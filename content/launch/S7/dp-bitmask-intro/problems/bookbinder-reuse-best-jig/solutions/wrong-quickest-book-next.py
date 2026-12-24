import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    take = d[1:1 + n]
    s = [d[1 + n + j * n:1 + n + (j + 1) * n] for j in range(n)]
    done, total = [], 0
    while len(done) < n:
        cost, i = min((take[i] - max([s[j][i] for j in done], default=0), i) for i in range(n) if i not in done)
        total += cost
        done.append(i)
    print(total)


main()
