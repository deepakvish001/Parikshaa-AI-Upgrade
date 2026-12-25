import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[2 : 2 + n]
    label = list(range(n))
    diff = [0] * n
    low = [0] * n
    high = list(h)
    out = []
    for i in range(2 + n, len(data), 3):
        x, y, d = data[i] - 1, data[i + 1] - 1, data[i + 2]
        a, b = label[x], label[y]
        answer = 0
        if a == b:
            if diff[y] - diff[x] == d:
                answer = high[a] - low[a] + 1
        else:
            shift = diff[x] + d - diff[y]
            lo = max(low[a], low[b] - shift)
            hi = min(high[a], high[b] - shift)
            if lo <= hi:
                for v in range(n):
                    if label[v] == b:
                        label[v] = a
                        diff[v] += shift
                low[a], high[a] = lo, hi
                answer = hi - lo + 1
        out.append(answer)
    print(*out, sep="\n")


main()
