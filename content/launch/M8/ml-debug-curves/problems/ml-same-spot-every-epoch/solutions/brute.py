import sys


def steady_spot(loss, n, b, w):
    slots = {}
    spans = {}
    start = 0
    slot = 0
    for s, value in enumerate(loss):
        end = start + b - 1
        if end > n - 1:
            end = n - 1
        near = [loss[j] for j in range(s - w, s + w + 1) if 0 <= j < len(loss)]
        slots.setdefault(slot, []).append(value - sum(near) / len(near))
        spans[slot] = (start, end)
        if end == n - 1:
            start, slot = 0, 0
        else:
            start, slot = end + 1, slot + 1
    best = None
    for slot in sorted(slots):
        v = sorted(slots[slot])
        h = len(v) // 2
        score = v[h] if len(v) % 2 else (v[h - 1] + v[h]) / 2
        if best is None or score > best[1] + 1e-9:
            best = (slot, score)
    first, last = spans[best[0]]
    return best[0], first, last, best[1]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, n, b, w = [int(x) for x in data[at:at + 4]]
        at += 4
        loss = [float(x) for x in data[at:at + T]]
        at += T
        print("%d %d %d %.8f" % steady_spot(loss, n, b, w))


main()
