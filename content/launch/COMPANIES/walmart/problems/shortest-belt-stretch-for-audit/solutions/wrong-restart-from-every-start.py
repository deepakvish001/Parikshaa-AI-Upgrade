import sys


def audit_stretch(n, k, m, code):
    # Return (length, start) with start from 1, or (-1, 0).
    best, at = -1, 0
    for start in range(n):
        have = {}
        ready = 0
        for right in range(start, n):
            have[code[right]] = have.get(code[right], 0) + 1
            if have[code[right]] == m:
                ready += 1
            if ready >= k:
                if best < 0 or right - start + 1 < best:
                    best, at = right - start + 1, start + 1
                break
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
