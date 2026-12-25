import sys


def main():
    rows = [list(map(int, row.split())) for row in sys.stdin.read().split("\n") if row]
    k, T, q = rows[0]
    trains = [None] + [row[1:] for row in rows[1:k + 1]]
    for a, b, c, w, v in rows[k + 1:]:
        works = 0
        for x in trains[a]:
            found = False
            for y in [t for t in trains[b] if t >= x][:1]:
                if x <= y <= x + w:
                    for z in trains[c]:
                        if y <= z <= y + v:
                            found = True
            works += found
        print(works)


main()
