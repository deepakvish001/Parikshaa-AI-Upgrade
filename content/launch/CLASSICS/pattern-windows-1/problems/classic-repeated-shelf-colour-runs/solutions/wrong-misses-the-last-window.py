import sys


def repeated_runs(s, k):
    # Return the list of runs of length k that occur twice or more, in order of first appearance.
    value = {"R": 0, "G": 1, "B": 2, "Y": 3}
    mask = (1 << (2 * k)) - 1
    code = 0
    first = {}
    times = {}
    for i, letter in enumerate(s[:-1]):
        code = ((code << 2) | value[letter]) & mask
        if i >= k - 1:
            times[code] = times.get(code, 0) + 1  # viz: count
            if times[code] == 1:
                first[code] = i - k + 1
    return [s[p:p + k] for c, p in first.items() if times[c] > 1]


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    found = repeated_runs(data[2], k)
    print(len(found))
    for piece in found:
        print(piece)


main()
