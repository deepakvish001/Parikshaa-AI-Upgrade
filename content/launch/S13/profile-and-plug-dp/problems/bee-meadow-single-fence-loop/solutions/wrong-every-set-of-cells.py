import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, w = data[:3]
    value = data[3:]
    best = None
    for pick in range(1, 1 << (n * m)):
        inside = {divmod(c, m) for c in range(n * m) if pick >> c & 1}
        near = {}
        sides = 0
        for i, j in inside:
            for other, a, b in (
                ((i - 1, j), (i, j), (i, j + 1)),
                ((i + 1, j), (i + 1, j), (i + 1, j + 1)),
                ((i, j - 1), (i, j), (i + 1, j)),
                ((i, j + 1), (i, j + 1), (i + 1, j + 1)),
            ):
                if other not in inside:
                    sides += 1
                    near.setdefault(a, []).append(b)
                    near.setdefault(b, []).append(a)
        profit = sum(value[c] for c in range(n * m) if pick >> c & 1) - w * sides
        if best is not None and profit <= best:
            continue
        if any(len(x) != 2 for x in near.values()):
            continue
        first = next(iter(near))
        seen, stack = {first}, [first]
        while stack:
            for x in near[stack.pop()]:
                if x not in seen:
                    seen.add(x)
                    stack.append(x)
        if len(seen) == len(near):
            best = profit
    print(best)


main()
