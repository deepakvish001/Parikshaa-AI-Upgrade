import sys


def count_matching(s, t):
    # Return the number of pieces of s that can be changed into t.
    want = [0, 0, 0]
    for i, ch in enumerate(t):
        want[ord(ch) - 97] += 1 if i % 2 == 0 else -1
    x, y, z = want
    now = [0, 0, 0]
    seen = {(x % 2, y % 2, z % 2): 1}
    total = 0
    for i, ch in enumerate(s):
        now[ord(ch) - 97] += 1 if i % 2 == 0 else -1
        a, b, c = now
        total += seen.get((a % 2, b % 2, c % 2), 0)
        key = ((a + x) % 2, (b + y) % 2, (c + z) % 2)
        seen[key] = seen.get(key, 0) + 1
    return total


def main():
    s, t = sys.stdin.read().split()
    print(count_matching(s, t))


main()
