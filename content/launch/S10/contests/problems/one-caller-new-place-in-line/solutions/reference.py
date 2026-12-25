import sys


def fewest_switches(s):
    # s[i] is "H" or "E": the language of the caller at place i.
    n = len(s)
    blocks, lone, inner = 1, False, False
    for i in range(n):
        first = i == 0 or s[i - 1] != s[i]  # viz: seat
        last = i == n - 1 or s[i + 1] != s[i]
        if i > 0 and first:
            blocks += 1
        if first and last:
            lone = True
            if 0 < i < n - 1:
                inner = True
    if inner and blocks >= 4:
        return blocks - 3
    if lone and blocks >= 3:
        return blocks - 2
    return blocks - 1


def main():
    s = sys.stdin.readline().strip()
    print(fewest_switches(s))


main()
