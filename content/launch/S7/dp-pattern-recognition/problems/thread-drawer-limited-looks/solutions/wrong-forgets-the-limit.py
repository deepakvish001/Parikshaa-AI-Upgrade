import sys


def fewest_looks(freq, h):
    n = len(freq)
    far = 10**12
    total = [0]
    for f in freq:
        total.append(total[-1] + f)
    best = [[0 if l >= r else far for r in range(n + 1)] for l in range(n + 1)]
    for depth in range(1, n + 1):
        now = [[0 if l >= r else far for r in range(n + 1)] for l in range(n + 1)]
        for length in range(1, n + 1):
            stop = n - length + 1  # viz: len
            for l in range(stop):
                r = l + length
                side = min(best[l][m] + best[m + 1][r] for m in range(l, r))
                now[l][r] = min(far, side + total[r] - total[l])
        best = now
    return best[0][n] if best[0][n] < far else -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(fewest_looks(data[2:], data[1]))


main()
