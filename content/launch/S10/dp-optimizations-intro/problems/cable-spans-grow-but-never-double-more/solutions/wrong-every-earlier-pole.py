import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    x = data[1:n + 1]
    v = data[n + 1:]
    best = {}
    answer = v[0]
    for i in range(n):
        for k in range(i + 1, n):
            total = None
            if i == 0:
                total = v[0]
            for j in range(i):
                before = x[i] - x[j]
                if (j, i) in best and before <= x[k] - x[i] <= 2 * before:
                    if total is None or best[j, i] > total:
                        total = best[j, i]
            if total is not None:
                best[i, k] = total + v[k]
                answer = max(answer, total + v[k])
    print(answer)


main()
