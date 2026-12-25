import sys


def main():
    t = iter(sys.stdin.read().split())
    m, q = int(next(t)), int(next(t))
    slot = {}
    made = 0
    for _ in range(q):
        c = next(t)
        if c == "stats":
            print(len(slot), made)
            continue
        s = int(next(t))
        if c == "new":
            w = int(next(t))
            if s in slot:
                print("no")
            else:
                made += 1
                slot[s] = (made, w)
                print(made)
        elif c == "copy":
            b = int(next(t))
            if s not in slot or b in slot:
                print("no")
            else:
                made += 1
                slot[b] = (made, slot[s][1])
                print(made)
        elif s not in slot:
            print("no")
        elif c == "drop":
            del slot[s]
            print(len(slot))
        else:
            made += 1
            print(made, slot[s][1], len(slot) + 1)


main()
