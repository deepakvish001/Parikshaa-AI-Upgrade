class Group:
    def __init__(self, names):
        self.names = names
        self.logs = {name: [] for name in names}    # lists of (term, item)
        self.up = set(names)
        self.primary, self.term = names[0], 1
        self.last = []                              # the log of the last primary

    @staticmethod
    def common(a, b):
        """How many writes the two logs share from the beginning."""
        n = 0
        while n < len(a) and n < len(b) and a[n] == b[n]:
            n += 1
        return n

    def promote(self):
        up = [name for name in self.names if name in self.up]
        if not up:
            self.primary = None
            return None, []

        def rank(name):
            log = self.logs[name]
            return (log[-1][0] if log else 0, len(log))

        self.primary = max(up, key=rank)            # the first of equals
        self.term += 1
        same = self.common(self.last, self.logs[self.primary])
        return self.primary, [item for _, item in self.last[same:]]

    def write(self, item):
        if self.primary is None:
            return False
        self.logs[self.primary].append((self.term, item))
        return True

    def copy(self, name, n):
        mine, full = self.logs[name], self.logs[self.primary]
        same = self.common(mine, full)
        self.logs[name] = full[:same + n]
        return [item for _, item in mine[same:]]

    def crash(self, name):
        self.up.remove(name)
        if name != self.primary:
            return None
        self.last = list(self.logs[name])
        return self.promote()

    def back(self, name):
        self.up.add(name)
        return self.promote() if self.primary is None else None

    def log(self):
        if self.primary is None:
            return []
        return [item for _, item in self.logs[self.primary]]


# ---- The program around your class. ----
def show(items):
    return " ".join(items) or "-"


def main():
    q = int(input())
    names = input().split()
    group = Group(list(names))
    up, primary = set(names), names[0]
    for _ in range(q - 1):
        w = input().split()
        if w[0] == "write":
            print("taken" if group.write(w[1]) else "refused")
        elif w[0] == "log":
            print("log", show(group.log()))
        elif w[0] == "copy":
            if primary is None or w[1] == primary or w[1] not in up:
                print("skipped")
            else:
                print(w[1], "drops", show(group.copy(w[1], int(w[2]))))
        else:
            if w[0] == "crash":
                up.remove(w[1])
                text, result = w[1] + " down", group.crash(w[1])
            else:
                up.add(w[1])
                text, result = w[1] + " up", group.back(w[1])
            if result is not None:
                primary = result[0]
                text += f", primary {primary or 'none'}, lost {show(result[1])}"
            print(text)


main()
