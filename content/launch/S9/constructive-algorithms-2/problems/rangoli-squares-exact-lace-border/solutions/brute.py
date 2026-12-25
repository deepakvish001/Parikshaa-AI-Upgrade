import sys


def border(shape):
    total = 0
    for r, c in shape:
        for d in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if d not in shape:
                total += 1
    return total


def main():
    k, p = map(int, sys.stdin.read().split())
    shapes = {frozenset([(0, 0)])}
    for _ in range(k - 1):
        grown = set()
        for shape in shapes:
            for r, c in shape:
                for d in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if d not in shape:
                        new = set(shape) | {d}
                        low_r = min(a for a, b in new)
                        low_c = min(b for a, b in new)
                        grown.add(frozenset((a - low_r, b - low_c) for a, b in new))
        shapes = grown
    for shape in shapes:
        if border(shape) == p:
            print("YES")
            for r, c in shape:
                print(r + 1, c + 1)
            return
    print("NO")


main()
