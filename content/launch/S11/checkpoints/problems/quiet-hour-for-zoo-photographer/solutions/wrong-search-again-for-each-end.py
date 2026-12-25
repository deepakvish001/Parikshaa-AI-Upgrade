import sys


def longest_awake(T, sleeps):
    # sleeps is a list of (a, b). Return the longest run of minutes with nobody asleep.
    pieces = []
    for a, b in sleeps:
        if a < b:
            pieces.append((a, b))
        else:
            pieces.append((a, T))
            if b > 0:
                pieces.append((0, b))
    best = 0
    for _, end in pieces:
        point = end % T
        covered = False
        nearest = T
        for a, b in pieces:
            covered = covered or a <= point < b
            nearest = min(nearest, (a - point) % T)
        if not covered:
            best = max(best, nearest)
    return best
    pieces.sort()
    best = 0
    reach = pieces[0][1]
    for i, (a, b) in enumerate(pieces[1:], 1):
        best = max(best, a - reach)  # viz: gap
        reach = max(reach, b)  # viz: reach
    return max(best, pieces[0][0] + T - reach)  # viz: around


def main():
    data = sys.stdin.read().split()
    n, T = int(data[0]), int(data[1])
    sleeps = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    print(longest_awake(T, sleeps))


main()
