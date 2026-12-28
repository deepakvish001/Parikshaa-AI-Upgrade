import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        K, m, n, q = [int(x) for x in data[at:at + 4]]
        at += 4
        keys = []
        for _ in range(K):
            rows = []
            for _ in range(m + 1):
                rows.append([float(x) for x in data[at:at + m]])
                at += m
            keys.append((rows[:m], rows[m]))
        notes = [int(x) for x in data[at:at + n]]
        at += n
        for _ in range(q):
            lo, hi = int(data[at]), int(data[at + 1])
            h = [float(x) for x in data[at + 2:at + 2 + m]]
            at += 2 + m
            for note in notes[lo:hi]:
                matrix, extra = keys[note]
                new = []
                for i in range(m):
                    total = extra[i]
                    for j in range(m):
                        total += matrix[i][j] * h[j]
                    new.append(total)
                h = new
            print(" ".join("%.6f" % x for x in h))


main()
