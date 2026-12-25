import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    patrol = data[2:]
    best = [0] + [float("inf")] * n
    for _ in range(k):
        new = [float("inf")] * (n + 1)
        for end in range(1, n + 1):
            seen = {}
            noise = 0
            for start in range(end - 1, -1, -1):
                count, total = seen.get(patrol[start], (0, 0))
                noise += total - count * start
                seen[patrol[start]] = (count + 1, total + start)
                if best[start] + noise < new[end]:
                    new[end] = best[start] + noise
        best = new
    print(best[n])


main()
