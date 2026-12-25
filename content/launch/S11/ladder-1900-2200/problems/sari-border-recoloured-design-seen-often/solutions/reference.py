import sys


def longest_design(k, c):
    # Return (L, start) with start counted from 1.
    n = len(c)
    mod = (1 << 61) - 1
    base = 1000003
    prev = [-1] * n
    after = [n] * n
    last = {}
    for i, x in enumerate(c):
        if x in last:
            prev[i] = last[x]
            after[last[x]] = i
        last[x] = i
    power = [1] * (n + 1)
    for i in range(1, n + 1):
        power[i] = power[i - 1] * base % mod

    def first_place(size):
        h = 0
        for i in range(size):
            h = (h * base + (i - prev[i] if prev[i] >= 0 else 0)) % mod
        keys = []
        count = {}
        for left in range(n - size + 1):
            keys.append(h)  # viz: window
            count[h] = count.get(h, 0) + 1
            right = left + size
            if right == n:
                break
            j = after[left]
            if j < right:
                h -= (j - left) * power[right - 1 - j]
            add = right - prev[right] if prev[right] > left else 0
            h = (h * base + add) % mod
        for left, key in enumerate(keys):
            if count[key] >= k:
                return left
        return -1

    low, high = 1, n - k + 1
    while low < high:
        mid = (low + high + 1) // 2
        if first_place(mid) >= 0:
            low = mid
        else:
            high = mid - 1
    return low, first_place(low) + 1


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(*longest_design(k, [int(x) for x in data[2:]]))


main()
