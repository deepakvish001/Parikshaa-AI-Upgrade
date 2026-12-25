import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    tests = []
    for k in range(m):
        a, b, s = data[2 + 3 * k : 5 + 3 * k]
        tests.append((int(a), int(b), {i for i in range(n) if s[i] == "1"}))
    far = 10**12

    def solve(left):
        if len(left) == 1:
            return 0
        best = far
        for a, b, group in tests:
            yes = left & group
            no = left - group
            if yes and no:
                best = min(best, max(a + solve(yes), b + solve(no)))
        return best

    result = solve(set(range(n)))
    print(-1 if result >= far else result)


main()
