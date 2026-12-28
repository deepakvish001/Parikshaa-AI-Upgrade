import sys


def times(a, b):
    out = [[0.0] * len(b[0]) for _ in a]
    for i in range(len(a)):
        for j in range(len(b[0])):
            for k in range(len(b)):
                out[i][j] += a[i][k] * b[k][j]
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        p, q, c, steps, rounds = [int(x) for x in data[at:at + 5]]
        lr, beta = float(data[at + 5]), float(data[at + 6])
        at += 7
        blocks = []
        for _ in range(c + 1):
            block = []
            for _ in range(p):
                block.append([float(x) for x in data[at:at + q]])
                at += q
            blocks.append(block)
        w, grads = blocks[0], blocks[1:]
        memory = [[0.0] * q for _ in range(p)]
        for s in range(steps):
            g = grads[s % c]
            memory = [[beta * memory[i][j] + g[i][j] for j in range(q)] for i in range(p)]
            size = sum(a * a for row in memory for a in row) ** 0.5
            if size == 0:
                continue
            x = [[a / size for a in row] for row in memory]
            for _ in range(rounds):
                flipped = [[x[i][j] for i in range(p)] for j in range(q)]
                cube = times(x, times(flipped, x))
                x = [[1.5 * x[i][j] - 0.5 * cube[i][j] for j in range(q)] for i in range(p)]
            w = [[w[i][j] - lr * x[i][j] for j in range(q)] for i in range(p)]
        for row in w:
            print(" ".join("%.6f" % a for a in row))


main()
