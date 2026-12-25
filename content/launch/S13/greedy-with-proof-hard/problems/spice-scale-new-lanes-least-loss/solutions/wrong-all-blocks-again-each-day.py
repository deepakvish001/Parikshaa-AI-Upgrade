import sys
import bisect


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    p, row, inner = 1, [], 0
    for _ in range(data[0]):
        blocks = []  # (time, weight, loss inside the block)
        for j in range(data[p]):
            t, w = data[p + 1 + 2 * j], data[p + 2 + 2 * j]
            own = t * w
            while blocks and blocks[-1][1] * t < w * blocks[-1][0]:
                pt, pw, pown = blocks.pop()
                own += pown + pt * w
                t += pt
                w += pw
            blocks.append((t, w, own))
        p += 1 + 2 * data[p]
        for t, w, own in blocks:
            inner += own
            bisect.insort(row, (-((w << 60) // t), t, w))
        clock, loss = 0, inner
        for _, t, w in row:
            loss += clock * w
            clock += t
        print(loss)


main()
