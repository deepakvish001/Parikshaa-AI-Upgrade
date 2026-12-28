import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, D = (int(x) for x in data[at:at + 3])
        f = float(data[at + 3])
        at += 4
        rows = []
        for _ in range(n + m):
            rows.append([float(x) for x in data[at:at + D]])
            at += D
        past, new = rows[:n], rows[n:]
        for d in range(1, D + 1):
            total, used = 0.0, 0
            for q in new:
                far = []
                for x in past:
                    far.append(sum((x[j] - q[j]) ** 2 for j in range(d)) ** 0.5)
                if min(far) > 0:
                    total += (max(far) - min(far)) / min(far)
                    used += 1
            print("%.6f %.6f" % (total / used if used else -1.0, f ** (1.0 / d)))


main()
