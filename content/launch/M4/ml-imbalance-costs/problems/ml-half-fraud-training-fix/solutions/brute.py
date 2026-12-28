import sys


def real_life_chances(chance, trained, real):
    out = []
    for row in chance:
        alive = [c for c in range(len(row)) if row[c] > 0 and trained[c] > 0 and real[c] > 0]
        if not alive:
            out.append(list(real))
            continue
        new = [0.0] * len(row)
        for c in alive:
            whole = 0.0
            for j in alive:
                whole += (row[j] / row[c]) * (real[j] / real[c]) * (trained[c] / trained[j])
            new[c] = 1 / whole
        out.append(new)
    return out


def main():
    data = [float(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        trained, real = data[at:at + k], data[at + k:at + 2 * k]
        at += 2 * k
        chance = [data[at + i * k:at + i * k + k] for i in range(n)]
        at += n * k
        for row in real_life_chances(chance, trained, real):
            print(" ".join("%.6f" % x for x in row))


main()
