import sys


def longest_spell(n, p, q, result):
    # result has n characters W, L or D. Return the longest balanced length, or 0.
    first = {0: 0}
    total, best = 0, 0
    for i, match in enumerate(result, 1):
        if match == "W":
            total += q
        elif match == "L":
            total -= p
        if total in first:
            best = max(best, i - first[total])  # viz: seen
        else:
            first[total] = i  # viz: fresh
    return best


def main():
    data = sys.stdin.read().split()
    n, p, q = int(data[0]), int(data[1]), int(data[2])
    print(longest_spell(n, p, q, data[3]))


main()
