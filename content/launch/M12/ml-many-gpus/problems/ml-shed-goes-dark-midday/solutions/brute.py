import sys


def day_with_dark_sheds(rows, lr, G, S, events):
    d = len(rows[0]) - 1
    waiting = list(range(len(rows)))
    here = set()
    w = [0.0] * d
    used = [0] * S
    step = 0
    while waiting:
        step += 1
        for when, shed, kind in events:
            if when == step and kind == 1:
                here.add(shed)
        hands = {shed: [] for shed in sorted(here)}
        if hands:
            taken = waiting[:G]
            waiting = waiting[G:]
            while taken:
                for shed in hands:
                    if taken:
                        hands[shed].append(taken.pop(0))
        for when, shed, kind in events:
            if when == step and kind == 0:
                here.discard(shed)
                waiting = sorted(waiting + hands.pop(shed))
        pull = [0.0] * d
        for shed, hand in hands.items():
            used[shed] += len(hand)
            for i in hand:
                error = sum(a * b for a, b in zip(w, rows[i])) - rows[i][d]
                for j in range(d):
                    pull[j] += error * rows[i][j]
        w = [a - lr * b / G for a, b in zip(w, pull)]
    return step, w, used


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, G, S, E = [int(x) for x in data[at:at + 5]]
        lr = float(data[at + 5])
        at += 6
        rows = []
        for _ in range(n):
            rows.append([float(x) for x in data[at:at + d + 1]])
            at += d + 1
        events = []
        for _ in range(E):
            events.append([int(x) for x in data[at:at + 3]])
            at += 3
        step, w, used = day_with_dark_sheds(rows, lr, G, S, events)
        print(step)
        print(" ".join("%.6f" % x for x in w))
        print(" ".join(map(str, used)))


main()
