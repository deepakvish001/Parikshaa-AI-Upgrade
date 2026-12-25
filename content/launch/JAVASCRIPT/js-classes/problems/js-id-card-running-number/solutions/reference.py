import sys


def main():
    d = sys.stdin.read().split()
    q = int(d[0])
    names = {}
    live = set()
    p = 1
    number = 501
    for _ in range(q):
        cmd = d[p]
        p += 1
        if cmd == "count":
            print(number - 501, len(live))
            continue
        a = d[p]
        p += 1
        if cmd == "make":
            names[number] = a
            live.add(number)
            print(number)
            number += 1
        elif cmd == "cancel":
            k = int(a)
            print("ok" if k in live else "no")
            live.discard(k)
        else:
            k = int(a)
            print(names[k] if k in live else "none")


main()
