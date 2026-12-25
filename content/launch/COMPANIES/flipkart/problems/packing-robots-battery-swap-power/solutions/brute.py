import sys


def main():
    data = sys.stdin.read().split()
    n, s, m = map(int, data[:3])
    bots = [tuple(int(x) for x in data[3 + 3 * i:6 + 3 * i]) for i in range(n)]
    done = [0] * n
    work = [0] * n
    rest = [0] * n
    minute = 0
    while True:
        minute += 1
        for i, (a, k, r) in enumerate(bots):
            if rest[i] > 0:
                rest[i] -= 1
                continue
            work[i] += 1
            if work[i] == a:
                work[i] = 0
                done[i] += 1
                if done[i] % k == 0:
                    rest[i] = r
        if sum(sorted(done, reverse=True)[:s]) >= m:
            print(minute)
            return


main()
