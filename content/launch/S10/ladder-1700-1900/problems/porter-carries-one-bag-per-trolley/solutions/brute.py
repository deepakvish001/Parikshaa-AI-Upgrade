import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]
    far = 10**18
    best = [0] + [far] * n
    for _ in range(m):
        new = [0] + [far] * n
        for i in range(1, n + 1):
            new[i] = best[i]
            for j in range(i):
                part = w[j:i]
                new[i] = min(new[i], max(best[j], sum(part) - max(part)))
        best = new
    print(best[n])


main()
