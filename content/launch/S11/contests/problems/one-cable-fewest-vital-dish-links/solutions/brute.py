import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, k = data[:3]
    dish = data[3:3 + k]
    rest = data[3 + k:]
    cables = [(rest[2 * i], rest[2 * i + 1]) for i in range(m)]

    def together(used):
        seen = {dish[0]}
        stack = [dish[0]]
        while stack:
            x = stack.pop()
            for a, b in used:
                for p, q in ((a, b), (b, a)):
                    if p == x and q not in seen:
                        seen.add(q)
                        stack.append(q)
        return all(d in seen for d in dish)

    best = 10 ** 9
    extras = [None] + [(a, b) for a in range(1, n + 1) for b in range(a + 1, n + 1)]
    for extra in extras:
        total = cables + ([extra] if extra else [])
        vital = 0
        for i in range(len(total)):
            if not together(total[:i] + total[i + 1:]):
                vital += 1
        best = min(best, vital)
    print(best)


main()
