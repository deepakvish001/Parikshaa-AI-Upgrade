import sys


def banner_mirrors(letters, lengths):
    # Return (number of mirror pieces, length of the longest one).
    m = len(letters)
    runs = list(zip(letters, lengths))
    pre = [0]
    for x in lengths:
        pre.append(pre[-1] + x)
    d = [0] * m
    left = right = 0
    total = longest = 0
    for i in range(m):
        r = min(d[left + right - i], right - i) if i < right else 0
        while i - r - 1 >= 0 and i + r + 1 < m and runs[i - r - 1] == runs[i + r + 1]:
            r += 1
        d[i] = r
        if i + r > right:
            left, right = i - r, i + r
        extra = pre[i + r + 1] - pre[i + 1]
        a, b = i - r - 1, i + r + 1
        if a >= 0 and b < m and letters[a] == letters[b]:
            extra += min(lengths[a], lengths[b])
        total += lengths[i] * (lengths[i] + 1) // 2 + extra
        longest = max(longest, lengths[i] + 2 * extra)  # viz: run
    return total, longest


def main():
    data = sys.stdin.read().split()
    print(*banner_mirrors(data[1::2], [int(x) for x in data[2::2]]))


main()
