import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    s = data[2]
    for k in range(q):
        l = int(data[3 + 3 * k]) - 1
        r = int(data[4 + 3 * k]) - 1
        p = int(data[5 + 3 * k])
        part = list(s[l : r + 1])
        bad = [i for i in range(len(part) - p) if part[i] != part[i + p]]
        ok = not bad
        if not ok and len(bad) <= 2:
            for i in bad:
                for spot, other in ((i, i + p), (i + p, i)):
                    old = part[spot]
                    part[spot] = part[other]
                    near = [j for j in (spot - p, spot) if 0 <= j and j + p < len(part)]
                    fixed = all(part[j] == part[j + p] for j in near)
                    part[spot] = old
                    if fixed and all(j in near for j in bad):
                        ok = True
        print("YES" if ok else "NO")


main()
