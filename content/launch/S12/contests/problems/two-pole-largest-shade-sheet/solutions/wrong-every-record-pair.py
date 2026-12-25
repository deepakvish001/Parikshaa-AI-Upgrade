import sys


def best_sheet(x, h):
    n = len(x)
    left = [0]
    for i in range(1, n):
        if h[i] > h[left[-1]]:
            left.append(i)
    right = [n - 1]
    for j in range(n - 2, -1, -1):
        if h[j] > h[right[-1]]:
            right.append(j)
    right.reverse()
    best = 0
    jobs = []
    for i in left:
        for j in right:
            best = max(best, (h[i] + h[j]) * (x[j] - x[i]))
    while jobs:
        a, b, c, d = jobs.pop()
        if a > b:
            continue
        mid = (a + b) // 2
        i = left[mid]
        hi, xi = h[i], x[i]
        top, pick = None, c
        for k in range(c, d + 1):
            j = right[k]
            value = (hi + h[j]) * (x[j] - xi)  # viz: try
            if top is None or value > top:
                top, pick = value, k
        best = max(best, top)
        jobs.append((a, mid - 1, c, pick))
        jobs.append((mid + 1, b, pick, d))
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    x = [int(v) for v in data[1:n + 1]]
    h = [int(v) for v in data[n + 1:2 * n + 1]]
    print(best_sheet(x, h))


main()
