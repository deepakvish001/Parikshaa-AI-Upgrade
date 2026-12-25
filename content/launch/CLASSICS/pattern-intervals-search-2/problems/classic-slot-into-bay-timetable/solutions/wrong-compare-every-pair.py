import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n = next(data)
    items = [(next(data), next(data)) for _ in range(n)]
    items.append((next(data), next(data)))
    changed = True
    while changed:
        changed = False
        for i in range(len(items)):
            a, b = items[i]
            for j in range(i + 1, len(items)):
                c, d = items[j]
                if a <= d and c <= b:
                    items[i] = (min(a, c), max(b, d))
                    del items[j]
                    changed = True
                    break
            if changed:
                break
    items.sort()
    print(len(items))
    for a, b in items:
        print(a, b)


main()
