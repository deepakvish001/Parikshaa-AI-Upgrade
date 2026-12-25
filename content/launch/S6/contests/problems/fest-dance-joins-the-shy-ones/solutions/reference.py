import sys


def dance_floor(ground):
    # ground is a list of strings. Return (dancers, last minute).
    r, c = len(ground), len(ground[0])
    w = c + 2
    cell = ["."] * (w * (r + 2))
    for i in range(r):
        cell[(i + 1) * w + 1:(i + 1) * w + 1 + c] = ground[i]
    need = [int(x) if x in "1234" else 0 for x in cell]
    minute = [0] * len(cell)
    seen = [0] * len(cell)
    queue = [u for u, x in enumerate(cell) if x == "D"]
    for u in queue:
        for v in (u - w, u - 1, u + 1, u + w):
            if need[v]:
                seen[v] += 1  # viz: tell
                if seen[v] == need[v]:
                    minute[v] = minute[u] + 1
                    queue.append(v)
    return len(queue), minute[queue[-1]] if queue else 0


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(*dance_floor(data[2:2 + r]))


main()
