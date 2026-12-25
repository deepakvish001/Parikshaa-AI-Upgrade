import sys


def audit_stretch(n, k, m, code):
    # Return (length, start) with start from 1, or (-1, 0).
    have = [0] * (100001)
    ready = 0
    left = 0
    best, at = -1, 0
    for right in range(n):
        have[code[right]] += 1  # viz: add
        if have[code[right]] >= m:
            ready += 1
        while ready >= k:
            if best < 0 or right - left + 1 < best:
                best, at = right - left + 1, left + 1
            if have[code[left]] == m:
                ready -= 1
            have[code[left]] -= 1
            left += 1
    return best, at


def main():
    data = sys.stdin.read().split()
    n, k, m = int(data[0]), int(data[1]), int(data[2])
    code = [int(x) for x in data[3:3 + n]]
    length, start = audit_stretch(n, k, m, code)
    if length < 0:
        print(-1)
    else:
        print(length, start)


main()
