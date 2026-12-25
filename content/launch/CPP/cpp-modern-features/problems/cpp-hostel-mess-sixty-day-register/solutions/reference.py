import sys


def main():
    t = sys.stdin.read().split()
    n, q = int(t[0]), int(t[1])
    ate = [set() for _ in range(n)]
    i = 2
    for _ in range(q):
        c = t[i]
        i += 1
        if c == "nobody":
            used = set()
            for s in ate:
                used |= s
            print(60 - len(used))
            continue
        a = int(t[i]) - 1
        i += 1
        if c in ("mark", "unmark", "both"):
            b = int(t[i])
            i += 1
        if c == "mark":
            ate[a].add(b)
        elif c == "unmark":
            ate[a].discard(b)
        elif c == "both":
            print(len(ate[a] & ate[b - 1]))
        elif c == "flip":
            ate[a] = set(range(1, 61)) - ate[a]
        elif c == "days":
            print(len(ate[a]))
        elif c == "full":
            print("yes" if len(ate[a]) == 60 else "no")
        else:
            print("".join("1" if d in ate[a] else "0" for d in range(1, 61)))
    print("eaten", sum(len(s) for s in ate))


main()
