class Change:
    def __init__(self, section, text):
        self.section, self.text = section, text  # text "" = erased


class Vault:
    def put(self, version, changes):
        raise NotImplementedError

    def get(self, version):
        raise NotImplementedError

    def remove(self, version):
        raise NotImplementedError

    def versions(self):
        raise NotImplementedError


class History:
    def __init__(self, vault):
        self._vault = vault
        self._base = self._newest()
        self._doc = self._at(self._base)

    def write(self, section, text):
        self._doc[section] = text

    def erase(self, section):
        return self._doc.pop(section, None) is not None

    def now(self):
        return self._texts(self._doc)

    def commit(self):
        newest = self._newest()
        changes = self._difference(self._at(self._base), self._doc)
        if not changes:
            return 0
        self._vault.put(newest + 1, changes)
        self._base = newest + 1
        return newest + 1

    def rebuild(self, version):
        return self._texts(self._at(version))

    def go_to(self, version):
        if version not in self._vault.versions():
            return False
        self._doc = self._at(version)
        self._base = version
        return True

    def drop(self, version):
        versions = self._vault.versions()
        if version not in versions[:-1]:
            return False
        following = versions[versions.index(version) + 1]
        changes = self._difference(self._at(version - 1), self._at(following))
        self._vault.remove(version)
        self._vault.put(following, changes)
        return True

    def _newest(self):
        return max(self._vault.versions(), default=0)

    def _at(self, version):
        doc = {}
        for v in self._vault.versions():
            if v > version:
                break
            for c in self._vault.get(v):
                if c.text:
                    doc[c.section] = c.text
                else:
                    doc.pop(c.section, None)
        return doc

    @staticmethod
    def _difference(old, new):
        return [Change(s, new.get(s, "")) for s in sorted(old.keys() | new.keys())
                if old.get(s) != new.get(s)]

    @staticmethod
    def _texts(doc):
        return [f"{s}:{doc[s]}" for s in sorted(doc)]


# ---- The program around your classes. ----
class Drawer(Vault):
    def __init__(self):
        self.lists = {}

    def put(self, version, changes):
        self.lists[version] = [Change(c.section, c.text) for c in changes]

    def get(self, version):
        return list(self.lists[version])

    def remove(self, version):
        del self.lists[version]

    def versions(self):
        return sorted(self.lists)


def main():
    vault = Drawer()
    h = History(vault)
    for _ in range(int(input())):
        name, *a = input().split()
        v = int(a[0]) if a and a[0].isdigit() else 0
        if name == "write":
            h.write(a[0], a[1])
        elif name == "erase":
            print("yes" if h.erase(a[0]) else "no")
        elif name == "now":
            print(" ".join(h.now()) or "-")
        elif name == "commit":
            print(h.commit())
        elif name == "goto":
            print("yes" if h.go_to(v) else "no")
        elif name == "drop":
            print("yes" if h.drop(v) else "no")
        elif name == "size":
            print(sum(len(x) for x in vault.lists.values()))
        elif name == "reopen":
            h = History(vault)
        elif v not in vault.lists:
            print("unknown")
        elif name == "rebuild":
            print(" ".join(h.rebuild(v)) or "-")
        else:
            print(" ".join(f"{c.section}:{c.text}" if c.text else c.section + "!" for c in vault.lists[v]) or "-")


main()
