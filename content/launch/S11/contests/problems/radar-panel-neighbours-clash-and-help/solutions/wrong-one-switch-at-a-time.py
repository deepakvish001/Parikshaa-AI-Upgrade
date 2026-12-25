import sys


def main():
    data = sys.stdin.read().split()
    h, w, P, Q = map(int, data[:4])
    value = list(map(int, data[4:4 + h * w]))
    near = [[] for _ in range(h * w)]
    for a in range(h * w):
        r, c = divmod(a, w)
        for dr, dc in ((0, 1), (0, -1), (1, 0), (-1, 0), (1, 1), (1, -1), (-1, 1), (-1, -1)):
            if 0 <= r + dr < h and 0 <= c + dc < w:
                near[a].append(((r + dr) * w + c + dc, Q if dr and dc else -P))
    on = [0] * (h * w)
    score = 0
    while True:
        best, pick = 0, -1
        for a in range(h * w):
            gain = value[a] + sum(g for b, g in near[a] if on[b])
            if on[a]:
                gain = -gain
            if gain > best:
                best, pick = gain, a
        if pick < 0:
            break
        on[pick] ^= 1
        score += best
    print(score)


main()
