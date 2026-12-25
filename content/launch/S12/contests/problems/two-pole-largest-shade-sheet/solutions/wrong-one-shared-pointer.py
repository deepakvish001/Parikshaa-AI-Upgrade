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
    jobs = [(0, len(left) - 1, 0, len(right) - 1)]
    while jobs:
        a, b, c, d = jobs.pop()
        if a > b:
            continue
        mid = (a + b) // 2
        i = left[mid]
        hi, xi = h[i], x[i]
        pick = c
        top = (hi + h[right[c]]) * (x[right[c]] - xi)
        while pick < d:
            j = right[pick + 1]
            value = (hi + h[j]) * (x[j] - xi)
            if value < top:
                break
            top, pick = value, pick + 1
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
