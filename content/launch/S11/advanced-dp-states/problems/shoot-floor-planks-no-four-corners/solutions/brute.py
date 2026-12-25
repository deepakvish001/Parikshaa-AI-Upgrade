import sys


def main():
    data = sys.stdin.read().split()
    h, w = int(data[0]), int(data[1])
    g = "".join(data[2:])
    tile = [None if ch == "." else -1 for ch in g]

    def valid():
        for r in range(h - 1):
            for c in range(w - 1):
                four = {tile[r * w + c], tile[r * w + c + 1], tile[(r + 1) * w + c], tile[(r + 1) * w + c + 1]}
                if len(four) == 4 and -1 not in four:
                    return False
        return True

    def go(p, number):
        while p < h * w and tile[p] is not None:
            p += 1
        if p == h * w:
            return 1 if valid() else 0
        total = 0
        for q, ok in ((p + 1, p % w + 1 < w), (p + w, p + w < h * w)):
            if ok and tile[q] is None:
                tile[p] = tile[q] = number
                total += go(p + 1, number + 1)
                tile[p] = tile[q] = None
        return total

    print(go(0, 0) % 1000000007)


main()
