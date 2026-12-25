import sys


def shortest_rewrite(roster):
    # roster has letters B, P, S, F. Return the length of the shortest block.
    n = len(roster)
    limit = n // 4
    out = {c: roster.count(c) for c in "BPSF"}
    if max(out.values()) <= limit:
        return 0
    best = n
    left = 0
    for right in range(n):
        out[roster[right]] -= 1  # viz: take
        while max(out.values()) <= limit:
            best = min(best, right - left + 1)
            out[roster[left]] += 1  # viz: give
            left += 1
    return best


def main():
    roster = sys.stdin.read().split()[0]
    print(shortest_rewrite(roster))


main()
