import sys


def count_matching(s, t):
    # Return the number of pieces of s that can be changed into t.
    want = [0, 0, 0]
    for i, ch in enumerate(t):
        want[ord(ch) - 97] += 1 if i % 2 == 0 else -1
    x, y, z = want
    now = [0, 0, 0]
    seen = {(x, y, z): 1}
    total = 0
    for i, ch in enumerate(s):
        now[ord(ch) - 97] += 1 if i % 2 == 0 else -1
        a, b, c = now
        total += seen.get((a, b, c), 0)  # viz: flag
        side = -1 if i % 2 == 0 else 1
        key = (a + side * x, b + side * y, c + side * z)
        seen[key] = seen.get(key, 0) + 1
    return total


def main():
    s, t = sys.stdin.read().split()
    print(count_matching(s, t))


main()
