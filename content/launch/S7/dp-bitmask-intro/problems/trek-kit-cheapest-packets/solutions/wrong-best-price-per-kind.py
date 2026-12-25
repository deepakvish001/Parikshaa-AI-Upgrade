import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    k, m = d[0], d[1]
    at = 2
    packs = []
    for _ in range(m):
        price, c = d[at], d[at + 1]
        packs.append((price, set(d[at + 2:at + 2 + c])))
        at += 2 + c
    have, total = set(), 0
    while len(have) < k:
        options = [(p / len(s - have), p, s) for p, s in packs if s - have]
        if not options:
            print(-1)
            return
        _, p, s = min(options, key=lambda o: (o[0], o[1]))
        have |= s
        total += p
    print(total)


main()
