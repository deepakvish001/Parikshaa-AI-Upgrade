import sys


def count_matching(s, t):
    # Return the number of pieces of s that can be changed into t.
    want = [0, 0, 0]
    for i, ch in enumerate(t):
        want[ord(ch) - 97] += 1 if i % 2 == 0 else -1
    x, y, z = want
    total = 0
    for i in range(len(s)):
        now = [0, 0, 0]
        for j in range(i, len(s)):
            now[ord(s[j]) - 97] += 1 if (j - i) % 2 == 0 else -1
            total += now == want
    return total


def main():
    s, t = sys.stdin.read().split()
    print(count_matching(s, t))


main()
