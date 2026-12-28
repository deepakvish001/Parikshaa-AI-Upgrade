import sys


def step_down(w, g, rate):
    new = []
    for i in range(len(w)):
        move = rate * abs(g[i])
        if g[i] > 0:
            new.append(w[i] - move)
        else:
            new.append(w[i] + move)
    return new


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rate = int(data[at]), float(data[at + 1])
        at += 2
        w = [float(v) for v in data[at:at + n]]
        at += n
        g = [float(v) for v in data[at:at + n]]
        at += n
        for row in (step_down(w, g, rate), w):
            print(" ".join("%.6f" % v for v in row))


main()
