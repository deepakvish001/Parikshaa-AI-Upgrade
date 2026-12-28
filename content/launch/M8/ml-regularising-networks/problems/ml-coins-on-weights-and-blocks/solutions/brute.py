import sys


def main():
    data = sys.stdin.read().split()
    at = 1

    def table(rows, cols):
        nonlocal at
        out = [[float(v) for v in data[at + i * cols:at + (i + 1) * cols]] for i in range(rows)]
        at += rows * cols
        return out

    for _ in range(int(data[0])):
        n, d, count = int(data[at]), int(data[at + 1]), int(data[at + 2])
        mode, last_keep, wire_keep = data[at + 3], float(data[at + 4]), float(data[at + 5])
        at += 6
        x = table(n, d)
        blocks = [(table(d, d), table(1, d)[0], table(1, n)[0], table(d, d)) for _ in range(count)]
        for i in range(n):
            row = x[i]
            for number, (w, b, coins, wires) in enumerate(blocks, 1):
                chance = 1.0
                if mode == "train":
                    chance = 1 - number * (1 - last_keep) / count
                    if coins[i] >= chance:
                        continue
                new = []
                for j in range(d):
                    z = b[j]
                    for k in range(d):
                        if mode == "test":
                            z += row[k] * w[k][j]
                        elif wires[k][j] < wire_keep:
                            z += row[k] * w[k][j] / wire_keep
                    new.append(row[j] + (z / chance if z > 0 else 0.0))
                row = new
            print(" ".join("%.8f" % v for v in row))


main()
