import sys


def longest_calm(apps, k):
    # Return the length of the longest stretch with at most k repeats.
    seen = {}
    repeats = left = best = 0
    for right, app in enumerate(apps):
        if seen.get(app, 0):
            repeats += 1
        seen[app] = seen.get(app, 0) + 1  # viz: take
        while repeats > k:
            old = apps[left]
            seen[old] -= 1
            if seen[old]:
                repeats -= 1
            left += 1  # viz: drop
        best = max(best, right - left + 1)
    return best


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    apps = [int(x) for x in data[2:]]
    print(longest_calm(apps, k))


main()
