import sys


def last_better(losses, least):
    at, low = 0, None
    for i, loss in enumerate(losses, 1):
        if loss is None:
            continue
        if low is None or low - loss > least:
            at, low = i, loss
    return at, low


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, epochs, patience, least = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        start = [float(v) for v in data[at:at + d]]
        at += d
        losses, moves = [], []
        for _ in range(epochs):
            losses.append(None if data[at] == "nan" else float(data[at]))
            moves.append([float(v) for v in data[at + 1:at + 1 + d]])
            at += 1 + d
        ran = epochs
        for e in range(1, epochs + 1):
            if e - last_better(losses[:e], least)[0] == patience:
                ran = e
                break
        best, low = last_better(losses[:ran], least)
        final = [start[j] + sum(m[j] for m in moves[:best]) for j in range(d)]
        print(ran, best, "inf" if low is None else "%.6f" % low, " ".join("%.6f" % v for v in final))


main()
