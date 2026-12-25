import sys


def count_stretches(s, t):
    # Return the number of fixable stretches.
    have = [1, 0, 0]
    wrong = count = 0
    for a, b in zip(s, t):
        wrong = (wrong + (a != b)) % 3
        count += have[wrong]
        have[wrong] += 1
    return count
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
