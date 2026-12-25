import sys


def longest_quiet(T, c, shows):
    # shows is a list of (s, e) pairs. Return the longest free stretch.
    reach = 0
    best = 0
    for s, e in sorted(shows):
        best = max(best, s - reach)
        reach = max(reach, e + c)  # viz: show
    return max(best, T - reach)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, T, c = data[:3]
    shows = [(data[i], data[i + 1]) for i in range(3, 3 + 2 * n, 2)]
    print(longest_quiet(T, c, shows))


main()
