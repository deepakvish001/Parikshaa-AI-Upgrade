import sys


def fewest_taps(n, names, calls):
    # Return a list with the fewest taps for each friend, in input order.
    order = sorted(range(n), key=lambda i: (-calls[i], names[i]))
    seen = {}
    taps = [0] * n
    for i in order:
        name = names[i]
        best = len(name) + 1
        for length in range(1, len(name) + 1):
            start = name[:length]
            seen[start] = seen.get(start, 0) + 1
            if seen[start] <= 3 and best > len(name):
                best = min(best, length + seen[start])
        taps[i] = best  # viz: friend
    return taps


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    names = data[1::2]
    calls = [int(x) for x in data[2::2]]
    print(*fewest_taps(n, names, calls))


main()
