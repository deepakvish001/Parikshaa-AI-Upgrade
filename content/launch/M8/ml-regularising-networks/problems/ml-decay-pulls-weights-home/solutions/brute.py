import sys


def main():
    rows = [r.split() for r in sys.stdin.read().split("\n") if r.strip()]
    at = 1
    for _ in range(int(rows[0][0])):
        p, steps = int(rows[at][0]), int(rows[at][4])
        lr, beta, decay = [float(v) for v in rows[at][1:4]]
        at += 1
        for _ in range(p):
            pull = decay if rows[at][0] == "2" else 0.0
            done = []
            for a, b in zip(rows[at + 1], rows[at + 2]):
                w, g, v = float(a), float(b), 0.0
                for _ in range(steps):
                    v = beta * v + g
                    w = w - lr * v - lr * pull * w
                done.append("%.8f" % w)
            print(" ".join(done))
            at += 3


main()
