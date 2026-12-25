import sys


def common_prefix(s):
    n = len(s)
    z = [0] * n
    z[0] = n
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
    return z


def count_cuts(s):
    n = len(s)
    front = common_prefix(s)
    back = common_prefix(s[::-1])
    sign = [0] * (n + 1)
    sign[1] = 1
    for d in range(1, n // 2 + 1):
        if sign[d]:
            for x in range(2 * d, n + 1, d):
                sign[x] -= sign[d]
    total = 0
    for k in range(1, (n - 1) // 2 + 1):
        found = 0
        a, b = k + front[k], k + back[k]
        head, tail = front[n - k], back[n - k]
        whole = head >= k
        for m in range(2, min(n - 1, a + b) // k + 1):
            if sign[m] == 0:
                continue
            size = m * k
            cuts = 0
            if whole:
                low, high = max(k, size - b), min(size - k, a)
                if high >= low:
                    cuts += high - low + 1
            low, high = max(0, size - b), min(k - 1, head)
            if high >= low:
                cuts += high - low + 1
            low, high = max(0, size - a), min(k - 1, tail)
            if high >= low:
                cuts += high - low + 1
            found -= sign[m] * cuts
        total += found  # viz: length
    return total


def main():
    print(count_cuts(sys.stdin.read().strip()))


main()
