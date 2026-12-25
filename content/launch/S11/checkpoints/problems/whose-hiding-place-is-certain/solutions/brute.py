import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, s = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(s)]
    seen = [set() for _ in range(s)]
    used = set()
    pick = [0] * s
    found = [False]

    def place(i):
        if i == s:
            found[0] = True
            for j in range(s):
                seen[j].add(pick[j])
            return
        for locker in set(pairs[i]):
            if locker not in used:
                used.add(locker)
                pick[i] = locker
                place(i + 1)
                used.discard(locker)

    place(0)
    if not found[0]:
        print(-1)
    else:
        print(*[min(x) if len(x) == 1 else 0 for x in seen])


main()
