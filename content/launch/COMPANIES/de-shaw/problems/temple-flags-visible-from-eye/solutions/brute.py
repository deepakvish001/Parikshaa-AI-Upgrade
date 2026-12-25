import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    heights = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        kind, x, y = data[at:at + 3]
        at += 3
        if kind == 1:
            heights[x - 1] = y
            continue
        top, seen = y, 0
        for height in heights[x - 1:]:
            if height > top:
                top = height
                seen += 1
        print(seen)
main()
