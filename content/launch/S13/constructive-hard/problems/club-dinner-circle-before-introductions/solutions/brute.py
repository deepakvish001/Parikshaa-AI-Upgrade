import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    pairs = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(m + q)]
    friend = {frozenset(p) for p in pairs[:m]}
    partner = {frozenset(p) for p in pairs[m:]}

    def good(line):
        around = {frozenset((line[i - 1], line[i])) for i in range(n)}
        return around <= friend and partner <= around

    def grow(line, left):
        if not left:
            return line if good(line) else None
        for x in sorted(left):
            if frozenset((line[-1], x)) in friend:
                found = grow(line + [x], left - {x})
                if found:
                    return found
        return None

    print(*grow([1], set(range(2, n + 1))))


main()
