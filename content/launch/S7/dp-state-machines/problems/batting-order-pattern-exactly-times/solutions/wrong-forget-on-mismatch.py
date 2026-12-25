import sys


def count_orders(n, k, p):
    MOD = 1000000007
    m = len(p)
    step = []
    for s in range(m):
        row = []
        for c in "LR":
            t = p[:s] + c
            found = 1 if t == p else 0
            length = min(len(t), m - 1)
            while not p.startswith(t[len(t) - length:]):
                length -= 1
            keep = s + 1 if p.startswith(t) and not found else length if found else 0
            row.append((keep, found))
        step.append(row)
    dp = [[0] * (k + 1) for _ in range(m)]
    dp[0][0] = 1
    for position in range(n):
        new = [[0] * (k + 1) for _ in range(m)]
        for s in range(m):
            for target, found in step[s]:
                line, old = new[target], dp[s]
                for c in range(found, k + 1):
                    line[c] = (line[c] + old[c - found]) % MOD
        dp = new  # viz: place
    return sum(row[k] for row in dp) % MOD


def main():
    data = sys.stdin.read().split()
    print(count_orders(int(data[0]), int(data[1]), data[2]))


main()
