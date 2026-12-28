import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, steps, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rules = []
        for _ in range(r):
            rules.append((data[at], data[at + 1], float(data[at + 2]), float(data[at + 3]), float(data[at + 4])))
            at += 5
        factors = [float(x) for x in data[at:at + steps]]
        at += steps
        for _ in range(p):
            name, axes = data[at], int(data[at + 1])
            size = 1
            for x in data[at + 2:at + 2 + axes]:
                size *= int(x)
            at += 2 + axes
            weights = [float(x) for x in data[at:at + size]]
            at += size
            group = -1
            for i in range(r - 1, -1, -1):
                kind, value = rules[i][0], rules[i][1]
                if kind == "dim":
                    ok = int(value) == axes
                elif kind == "start":
                    ok = name[:len(value)] == value
                else:
                    ok = len(name) >= len(value) and name[len(name) - len(value):] == value
                if ok:
                    group = i
            if group >= 0:
                rate, decay, beta = rules[group][2:]
                for j in range(size):
                    w, m = weights[j], 0.0
                    for s in range(steps):
                        m = beta * m + float(data[at + s * size + j])
                        w = w - rate * factors[s] * m - rate * factors[s] * decay * w
                    weights[j] = w
            at += steps * size
            print(group, " ".join("%.6f" % w for w in weights))


main()
