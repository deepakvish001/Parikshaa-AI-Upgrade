import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    best = [-1]
    seen = [[0, 0] for _ in range(m)]
    chosen = []
    used = set()

    def go(i, size):
        if i == m:
            if size > best[0]:
                best[0] = size
                for s in seen:
                    s[0] = s[1] = 0
            if size == best[0]:
                for animal, side in chosen:
                    seen[animal][side] = 1
            return
        go(i + 1, size)
        for side in (0, 1):
            vet = pairs[i][side]
            if vet not in used:
                used.add(vet)
                chosen.append((i, side))
                go(i + 1, size + 1)
                chosen.pop()
                used.remove(vet)

    go(0, 0)
    for s in seen:
        print(f"{s[0]}{s[1]}")


main()
