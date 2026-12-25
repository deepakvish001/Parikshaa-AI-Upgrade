import sys


def repeated_runs(s, k):
    # Return the list of runs of length k that occur twice or more, in order of first appearance.
    value = {"R": 0, "G": 1, "B": 2, "Y": 3}
    mask = (1 << (2 * k)) - 1
    code = 0
    first = {}
    times = {}
    for i, letter in enumerate(s):
        code = ((code << 2) | value[letter]) & mask
        if i >= k - 1:
            times[code] = times.get(code, 0) + 1  # viz: count
            if times[code] == 1:
                first[code] = i - k + 1
    seen = {}
    out = []
    for i in range(len(s) - k + 1):
        piece = s[i:i + k]
        seen[piece] = seen.get(piece, 0) + 1
        if seen[piece] == 2:
            out.append(piece)
    return out


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    found = repeated_runs(data[2], k)
    print(len(found))
    for piece in found:
        print(piece)


main()
