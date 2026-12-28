import sys


def play_by_belief(a, b, win, u):
    a, b, left = a[:], b[:], u[::-1]
    picks = []
    for row in win:
        best, best_draw = -1, -1.0
        for i in range(len(a)):
            piece = [left.pop() for _ in range(a[i] + b[i] - 1)]
            for _ in range(a[i] - 1):
                piece.remove(min(piece))
            draw = min(piece)
            if draw > best_draw:
                best, best_draw = i, draw
        picks.append(best)
        if row[best] == 1:
            a[best] += 1
        else:
            b[best] += 1
    return picks, [x / (x + y) for x, y in zip(a, b)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, rounds = int(data[at]), int(data[at + 1])
        at += 2
        a = [int(x) for x in data[at:at + k]]
        at += k
        b = [int(x) for x in data[at:at + k]]
        at += k
        win = []
        for _ in range(rounds):
            win.append([int(x) for x in data[at:at + k]])
            at += k
        need = (sum(a) + sum(b) - k) * rounds + rounds * (rounds - 1) // 2
        u = [float(x) for x in data[at:at + need]]
        at += need
        picks, belief = play_by_belief(a, b, win, u)
        print(" ".join(str(p + 1) for p in picks))
        print(" ".join("%.6f" % x for x in belief))


main()
