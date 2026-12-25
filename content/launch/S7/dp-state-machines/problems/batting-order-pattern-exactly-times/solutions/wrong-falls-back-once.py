import sys


def main():
    data = sys.stdin.read().split()
    n, k, p = int(data[0]), int(data[1]), data[2]
    MOD = 1000000007
    m = len(p)
    fail = [0] * m
    j = 0
    for i in range(1, m):
        while j and p[i] != p[j]:
            j = fail[j - 1]
        if p[i] == p[j]:
            j += 1
        fail[i] = j
    step = []
    for s in range(m):
        row = []
        for c in "LR":
            t = s
            if p[t] != c and t:
                t = fail[t - 1]
            t = t + 1 if p[t] == c else 0
            if t == m:
                row.append((fail[m - 1], 1))
            else:
                row.append((t, 0))
        step.append(row)
    dp = [[0] * (k + 1) for _ in range(m)]
    dp[0][0] = 1
    for _ in range(n):
        new = [[0] * (k + 1) for _ in range(m)]
        for s in range(m):
            for target, found in step[s]:
                line, old = new[target], dp[s]
                for c in range(found, k + 1):
                    line[c] = (line[c] + old[c - found]) % MOD
        dp = new
    print(sum(row[k] for row in dp) % MOD)


main()
