import sys


def run(T, J, R, D, beta, photo, known, A, b, noise):
    def left(day):
        out = 1.0
        for v in beta[:day]:
            out *= 1 - v
        return out

    x, day, asked, at = noise[0], T, 0, 1
    started = {}
    came_down = False
    while day > 0:
        z = noise[at]
        at += 1
        up = came_down and day % J == 0 and day + J <= T and started.get(day, 0) < R - 1
        if up:
            started[day] = started.get(day, 0) + 1
            factor, var = 1.0, 0.0
            for d in range(day, day + J):
                factor *= (1 - beta[d]) ** 0.5
                var = var * (1 - beta[d]) + beta[d]
            x = [factor * v + var ** 0.5 * n for v, n in zip(x, z)]
            day += J
            came_down = False
            continue
        asked += 1
        now, before, step = left(day), left(day - 1), beta[day - 1]
        new = []
        for i in range(len(x)):
            row, k = i - i % D, i % D
            if known[k]:
                new.append(before ** 0.5 * photo[k] + (1 - before) ** 0.5 * z[i])
            else:
                e = sum(A[k][m] * x[row + m] for m in range(D)) + day / T * b[k]
                mean = (x[i] - step / (1 - now) ** 0.5 * e) / (1 - step) ** 0.5
                new.append(mean + (step * (1 - before) / (1 - now)) ** 0.5 * z[i])
        x = new
        day -= 1
        came_down = True
    return asked, x


def main():
    lines = iter(sys.stdin.read().split("\n"))
    row = lambda: [float(v) for v in next(lines).split()]
    for _ in range(int(next(lines))):
        T, J, R, B, D, M = (int(v) for v in next(lines).split())
        beta, photo, known = row(), row(), [int(v) for v in row()]
        A = [row() for _ in range(D)]
        b = row()
        asked, x = run(T, J, R, D, beta, photo, known, A, b, [row() for _ in range(M)])
        print(asked)
        for i in range(B):
            print(" ".join("%.6f" % v for v in x[i * D:i * D + D]))


main()
