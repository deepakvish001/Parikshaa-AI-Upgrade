import sys


def fewest_watchers(n, L, h, s, e):
    # Villager i can come at s[i] and stays until e[i]. Return the count, or -1.
    shifts = sorted(zip(s, e))
    at = end = best = count = 0
    while end < L:
        limit = end - h if count else 0
        while at < n and (shifts[at][0] < limit or count == 0 and shifts[at][0] == 0):
            best = max(best, shifts[at][1])  # viz: look
            at += 1
        if best <= end:
            return -1
        end = best
        count += 1  # viz: pick
    return count


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, L, h = data[:3]
    print(fewest_watchers(n, L, h, data[3::2], data[4::2]))


main()
