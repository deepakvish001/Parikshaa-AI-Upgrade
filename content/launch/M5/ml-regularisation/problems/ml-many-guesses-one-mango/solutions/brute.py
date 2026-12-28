import sys


def split_error(guesses, scale):
    n, R = len(scale[0]), len(scale)
    middle = [sum(row[i] for row in scale) / R for i in range(n)]
    noise = sum((row[i] - middle[i]) ** 2 for row in scale for i in range(n)) / (n * R)
    table = []
    for models in guesses:
        B = len(models)
        bias = spread = total = 0.0
        for i in range(n):
            mean = sum(m[i] for m in models) / B
            bias += (mean - middle[i]) ** 2 / n
            for m in models:
                spread += (m[i] - mean) ** 2 / (n * B)
                for row in scale:
                    total += (m[i] - row[i]) ** 2 / (n * B * R)
        table.append([bias, spread, total])
    low = min(row[2] for row in table)
    best = 1
    while table[best - 1][2] > low + 1e-6:
        best += 1
    return noise, table, best


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, B, R, n = (int(v) for v in data[at:at + 4])
        at += 4
        rows = []
        for _ in range(K * B + R):
            rows.append([float(v) for v in data[at:at + n]])
            at += n
        noise, table, best = split_error([rows[k * B:(k + 1) * B] for k in range(K)], rows[K * B:])
        print("%.9f %d" % (noise, best))
        for row in table:
            print("%.9f %.9f %.9f" % tuple(row))


main()
