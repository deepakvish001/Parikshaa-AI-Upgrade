import sys


def count_stretches(s, t):
    # Return the number of fixable stretches.
    seen = [1, 0, 0, 0]
    state = total = 0
    for i in range(len(s)):
        if s[i] != t[i]:
            state ^= 1 << (i % 3)
        key = min(state, state ^ 7)
        total += seen[key]  # viz: add
        seen[key] += 1
    return total


def main():
    data = sys.stdin.read().split()
    print(count_stretches(data[1], data[2]))


main()
