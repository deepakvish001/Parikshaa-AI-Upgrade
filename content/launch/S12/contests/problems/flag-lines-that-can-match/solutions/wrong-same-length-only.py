import sys


def count_matching(s, t):
    # Return the number of pieces of s that can be changed into t.
    want = [0, 0, 0]
    for i, ch in enumerate(t):
        want[ord(ch) - 97] += 1 if i % 2 == 0 else -1
    x, y, z = want
    now = [0, 0, 0]
    sums = [(0, 0, 0)]
    for i, ch in enumerate(s):
        now[ord(ch) - 97] += 1 if i % 2 == 0 else -1
        sums.append(tuple(now))
    total = 0
    m = len(t)
    for l in range(len(s) - m + 1):
        side = 1 if l % 2 == 0 else -1
        total += all(side * (sums[l + m][k] - sums[l][k]) == want[k] for k in range(3))
    return total


def main():
    s, t = sys.stdin.read().split()
    print(count_matching(s, t))


main()
