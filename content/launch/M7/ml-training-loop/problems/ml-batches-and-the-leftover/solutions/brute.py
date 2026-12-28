import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, size, keep = (int(v) for v in data[at:at + 4])
        at += 4
        x = []
        for _ in range(n):
            x.append([float(v) for v in data[at:at + d]])
            at += d
        y = [float(v) for v in data[at:at + n]]
        at += n
        order = [int(v) for v in data[at:at + n]]
        at += n
        full, shelf = [], []
        for i in order:
            shelf.append(i)
            if len(shelf) == size:
                full.append(shelf)
                shelf = []
        if shelf and keep:
            full.append(shelf)
        print(len(full))
        for shelf in full:
            out = [str(len(shelf))]
            for j in range(d):
                out.append("%.6f" % (sum(x[i][j] for i in shelf) / len(shelf)))
            out += ["%.6f" % y[shelf[0]], "%.6f" % y[shelf[-1]]]
            print(" ".join(out))


main()
