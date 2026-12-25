import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m = next(data), next(data)
    recipes = []
    for _ in range(2 * n):
        h = next(data)
        k = next(data)
        recipes.append((h, [next(data) for _ in range(k)]))
    best = -1
    for mask in range(1 << n):
        owner = {}
        day = 0
        good = True
        for i in range(n):
            h, tools = recipes[2 * i + (mask >> i & 1)]
            day = max(day, h)
            for t in tools:
                if t in owner:
                    good = False
                owner[t] = i
        if good and (best < 0 or day < best):
            best = day
    print(best)


main()
