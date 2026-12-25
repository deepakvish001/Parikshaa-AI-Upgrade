import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    w = data[2: 2 + n]
    at = 2 + n
    tests = []
    for _ in range(m):
        price, s = data[at], data[at + 1]
        tests.append((price, set(data[at + 2: at + 2 + s])))
        at += 2 + s

    def solve(towers):
        if len(towers) == 1:
            return 0
        best = -1
        weight = sum(w[t - 1] for t in towers)
        for price, listed in tests:
            yes = towers & listed
            no = towers - listed
            if not yes or not no:
                continue
            a = solve(yes)
            if a < 0:
                continue
            b = solve(no)
            if b < 0:
                continue
            total = price * weight + a + b
            if best < 0 or total < best:
                best = total
        return best

    print(solve(frozenset(range(1, n + 1))))


main()
