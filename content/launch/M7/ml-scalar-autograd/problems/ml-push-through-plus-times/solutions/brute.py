import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m = int(data[at]), int(data[at + 1])
        at += 2
        value = [float(x) for x in data[at:at + n]]
        at += n
        slope = [float(x) for x in data[at:at + n]]
        at += n
        ops = []
        for _ in range(m):
            ops.append((data[at], int(data[at + 1]), int(data[at + 2]), float(data[at + 3])))
            at += 4
        print(" ".join("%.6f" % (value[i] + value[j] if op == "add" else value[i] * value[j]) for op, i, j, s in ops))
        for k in range(n):
            for op, i, j, s in ops:
                if i == k:
                    slope[k] += s if op == "add" else s * value[j]
                if j == k:
                    slope[k] += s if op == "add" else s * value[i]
        print(" ".join("%.6f" % x for x in slope))


main()
