import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    left = {(r, c) for r in range(n) for c in range(m) if data[2 + r][c] == "#"}

    def shift(squares):
        a = min(r for r, c in squares)
        b = min(c for r, c in squares)
        return frozenset((r - a, c - b) for r, c in squares)

    shapes = []
    while left:
        patch = [left.pop()]
        for r, c in patch:
            for o in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                if o in left:
                    left.remove(o)
                    patch.append(o)
        turns = []
        now = patch
        for _ in range(4):
            turns.append(shift(now))
            now = [(c, -r) for r, c in now]
        for entry in shapes:
            if entry[0] in turns:
                entry[1] += 1
                break
        else:
            shapes.append([turns[0], 1])
    print(len(shapes), max([e[1] for e in shapes], default=0))


main()
