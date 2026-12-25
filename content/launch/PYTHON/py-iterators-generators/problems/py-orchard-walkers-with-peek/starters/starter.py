import sys


# Write the walker class here.
class Orchard:
    def __init__(self, rows):
        self.rows = rows
    def __iter__(self):
        return iter(())


def main():
    lines = sys.stdin.read().split("\n")
    r, c, q = map(int, lines[0].split())
    rows = [list(map(int, lines[1 + i].split())) for i in range(r)]
    orchard = Orchard(rows)
    walkers = []
    for line in lines[1 + r:1 + r + q]:
        p = line.split()
        if p[0] == "new":
            walkers.append(iter(orchard))
        elif p[0] == "next":
            print(next(walkers[int(p[1]) - 1], "stop"))
        elif p[0] == "peek":
            print(walkers[int(p[1]) - 1].peek())
        elif p[0] == "set":
            rows[int(p[1]) - 1][int(p[2]) - 1] = int(p[3])
        elif p[0] == "row":
            rows.append(list(map(int, p[1:])))
        elif p[0] == "rest":
            count = total = 0
            for value in walkers[int(p[1]) - 1]:
                count += 1
                total += value
            print(count, total)
        else:
            print(sum(a == b for a, b in zip(orchard, orchard)))


main()
