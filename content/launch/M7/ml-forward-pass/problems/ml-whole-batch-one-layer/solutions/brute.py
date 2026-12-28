import sys


def one_box(box, w, b):
    out = []
    for j in range(len(b)):
        z = b[j]
        for i in range(len(box)):
            z += box[i] * w[i][j]
        out.append(z if z > 0 else 0.0)
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, p, q = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        x = []
        for _ in range(max(n, 1)):
            x.append([float(v) for v in data[at:at + p]])
            at += p
        w = []
        for _ in range(p):
            w.append([float(v) for v in data[at:at + q]])
            at += q
        b = [float(v) for v in data[at:at + q]]
        at += q
        if n == 0:
            print(q)
        else:
            print(n, q)
        for box in x:
            print(" ".join("%.6f" % v for v in one_box(box, w, b)))


main()
