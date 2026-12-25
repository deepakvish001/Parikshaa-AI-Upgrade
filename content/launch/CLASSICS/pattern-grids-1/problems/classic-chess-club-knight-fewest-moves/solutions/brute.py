import sys


def main():
    x, y = [int(v) for v in sys.stdin.read().split()]
    seen = {(0, 0)}
    level = [(0, 0)]
    moves = 0
    while (x, y) not in seen:
        moves += 1
        nxt = []
        for a, b in level:
            for p in (-2, -1, 1, 2):
                for q in (-2, -1, 1, 2):
                    cell = (a + p, b + q)
                    if abs(p) != abs(q) and cell not in seen:
                        seen.add(cell)
                        nxt.append(cell)
        level = nxt
    print(moves)


main()
