import sys


def fewest_carries(n, t):
    # t[i] is the owner of the trunk under bed i (1..n), 0 if none. t[0] is not used.
    seen = [False] * (n + 1)
    carries = 0
    for bed in range(1, n + 1):
        if t[bed] != 0 and t[bed] != bed:
            carries += 1
    for bed in range(1, n + 1):
        at = bed
        while at != 0 and not seen[at] and t[at] != at:
            seen[at] = True  # viz: step
            at = t[at]
            if at == bed:
                carries += 1
    moved = sum(1 for b in range(1, n + 1) if t[b] != 0 and t[b] != b)
    return moved + (1 if carries > moved else 0)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    t = [0] + [int(x) for x in data[1:]]
    print(fewest_carries(n, t))


main()
