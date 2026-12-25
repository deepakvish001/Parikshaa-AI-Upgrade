import sys


def main():
    d = sys.stdin.read().split()
    left = [(d[i], int(d[i + 1]), int(d[i + 2])) for i in range(1, 3 * int(d[0]) + 1, 3)]
    first = left[0][0]
    out = []
    while left:
        best = left[0]
        for s in left[1:]:
            if s[1] > best[1] or (s[1] == best[1] and (s[2] < best[2] or (s[2] == best[2] and s[0] < best[0]))):
                best = s
        left.remove(best)
        out.append(best[0])
    print(" ".join(out))
    print(first)


main()
