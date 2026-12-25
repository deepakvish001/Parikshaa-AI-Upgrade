import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, total = data[:3]
    spec = [data[3 + 3 * i:6 + 3 * i] for i in range(n)]
    done = [0] * n
    work = [0] * n
    cool = [0] * n
    minute = 0
    while sum(sorted(done, reverse=True)[:k]) < total:
        minute += 1
        for i, (t, b, r) in enumerate(spec):
            if cool[i]:
                cool[i] -= 1
                continue
            work[i] += 1
            if work[i] == t:
                work[i] = 0
                done[i] += 1
                if done[i] % b == 0:
                    cool[i] = r
    print(minute)


main()
