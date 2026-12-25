import sys


def best_motif(s):
    # Return (length, start of the middle copy, 1-based), or (0, 0).
    n = len(s)
    z = [0] * n
    left = right = 0
    for i in range(1, n):
        k = 0
        if i < right:
            k = min(right - i, z[i - left])
        while i + k < n and s[k] == s[i + k]:
            k += 1
        z[i] = k
        if i + k > right:
            left, right = i, i + k
    low, high = n // 3 + 1, n // 3
    widest = 0
    for size in range(n // 3, 0, -1):
        while low > size:
            low -= 1
            widest = max(widest, z[low])
        while high < n - 2 * size:
            high += 1
            widest = max(widest, z[high])
        ends = z[n - size] == size  # viz: try
        if ends and widest >= size:
            for start in range(size, n - 2 * size + 1):
                if z[start] >= size:
                    return size, start + 1
    return 0, 0
def main():
    s = sys.stdin.read().split()[0]
    print(*best_motif(s))
main()
