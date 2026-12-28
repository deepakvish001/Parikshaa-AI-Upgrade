import sys


def why_stop(loss, slopes, tol_slope, tol_gain, patience, cap):
    for i in range(cap + 1):
        if sum(v * v for v in slopes[i]) ** 0.5 < tol_slope:
            return "slope", i
        if i >= patience:
            calm = True
            for j in range(i, i - patience, -1):
                if loss[j] > loss[j - 1] or loss[j - 1] - loss[j] >= tol_gain:
                    calm = False
                    break
            if calm:
                return "progress", i
    return "limit", cap


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d, patience, cap = (int(v) for v in data[at:at + 4])
        tol_slope, tol_gain = float(data[at + 4]), float(data[at + 5])
        at += 6
        loss = [float(v) for v in data[at:at + m]]
        at += m
        slopes = [[float(v) for v in data[at + i * d:at + i * d + d]] for i in range(m)]
        at += m * d
        print(*why_stop(loss, slopes, tol_slope, tol_gain, patience, cap))


main()
