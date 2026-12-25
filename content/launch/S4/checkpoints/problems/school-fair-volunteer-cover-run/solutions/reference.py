import sys


def longest_covered(n, need, teams):
    # teams holds (l, r, v). Return the longest run of safe slots.
    change = [0] * (n + 2)
    for l, r, v in teams:
        change[l] += v
        change[r + 1] -= v
    now = run = best = 0
    for slot in range(1, n + 1):
        now += change[slot]
        run = run + 1 if now >= need else 0  # viz: slot
        best = max(best, run)
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, need = data[0], data[1], data[2]
    teams = [tuple(data[3 + 3 * j:6 + 3 * j]) for j in range(q)]
    print(longest_covered(n, need, teams))


main()
