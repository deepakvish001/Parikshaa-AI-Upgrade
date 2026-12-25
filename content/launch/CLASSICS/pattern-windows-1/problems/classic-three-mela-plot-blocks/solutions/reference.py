import sys


def best_blocks(a, k):
    # Return a list of three 1-based starting plots.
    n = len(a)
    s = sum(a[:k])
    w = [s]
    for i in range(k, n):
        s += a[i] - a[i - k]
        w.append(s)
    m = len(w)
    left = [0] * m
    for i in range(1, m):
        left[i] = i if w[i] > w[left[i - 1]] else left[i - 1]
    right = [m - 1] * m
    for i in range(m - 2, -1, -1):
        right[i] = i if w[i] >= w[right[i + 1]] else right[i + 1]
    top, ans = -1, [1, 1, 1]
    for mid in range(k, m - k):
        x, y = left[mid - k], right[mid + k]
        total = w[x] + w[mid] + w[y]  # viz: mid
        if total > top:
            top, ans = total, [x + 1, mid + 1, y + 1]
    return ans


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    a = [int(x) for x in data[2:]]
    print(*best_blocks(a, k))


main()
