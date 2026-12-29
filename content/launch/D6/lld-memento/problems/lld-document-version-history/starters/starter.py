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
        pass  # TODO

    def write(self, section, text):
        pass

    def erase(self, section):
        return False

    def now(self):
        return []

    def commit(self):
        return 0

    def rebuild(self, version):
        return []

    def go_to(self, version):
        return False

    def drop(self, version):
        return False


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
