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
    free = {}
    used = {}
    for i in range(len(s) - k + 1):
        piece = s[i:i + k]
        if i >= free.get(piece, 0):
            used[piece] = used.get(piece, 0) + 1
            free[piece] = i + k
    return [piece for piece, count in used.items() if count > 1]


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    found = repeated_runs(data[2], k)
    print(len(found))
    for piece in found:
        print(piece)


main()
