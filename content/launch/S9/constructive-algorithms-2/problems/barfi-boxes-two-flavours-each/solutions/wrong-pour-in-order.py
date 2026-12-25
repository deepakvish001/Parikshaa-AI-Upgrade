import sys


def pack_boxes(n, W, w):
    # w[i] grams of kind i (1-based). Return n triples (p, x, q).
    out, kind = [], 1
    for _ in range(n):
        room, parts = W, []
        while room > 0:
            take = min(room, w[kind])
            parts.append((kind, take))
            w[kind] -= take
            room -= take
            if w[kind] == 0:
                kind += 1
        out.append((parts[0][0], parts[0][1], parts[-1][0]))
    return out
    small = [i for i in range(1, n + 1) if w[i] <= W]
    big = [i for i in range(1, n + 1) if w[i] > W]
    boxes = []
    for _ in range(n):
        if small:
            p = small.pop()
            x, q = w[p], p
            if x < W:
                q = big[-1]
                w[q] -= W - x  # viz: top
        else:
            p = q = big[-1]
            x = W
            w[p] -= W  # viz: full
        if big and w[big[-1]] <= W:
            last = big.pop()
            if w[last] > 0:
                small.append(last)
        boxes.append((p, x, q))  # viz: box
    return boxes


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, W = data[0], data[1]
    for box in pack_boxes(n, W, [0] + data[2:]):
        print(*box)


main()
