import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[:2]
    crates = [(d[2 + 2 * i], d[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    buyers = [(d[at + 2 * j], d[at + 1 + 2 * j]) for j in range(m)]

    def best(j, used):
        if j == m:
            return 0
        answer = best(j + 1, used)
        need, money = buyers[j]
        for i, (w, p) in enumerate(crates):
            if not used >> i & 1 and w >= need and p <= money:
                answer = max(answer, 1 + best(j + 1, used | 1 << i))
        return answer

    print(best(0, 0))


main()
