class Group:
    def __init__(self, names):
        # TODO: the logs, who is up, the primary and its term
        pass

    def write(self, item):
        return False

    def copy(self, name, n):
        return []

    def crash(self, name):
        return None

    def back(self, name):
        return None

    def log(self):
        return []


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
