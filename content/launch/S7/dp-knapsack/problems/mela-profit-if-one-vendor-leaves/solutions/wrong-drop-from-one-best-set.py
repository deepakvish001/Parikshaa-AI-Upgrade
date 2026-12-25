import sys


def best_without(n, W, width, fee):
    best = [0] * (W + 1)
    used = []
    for i in range(n):
        w, f = width[i], fee[i]
        row = bytearray(W + 1)
        for s in range(W, w - 1, -1):
            if best[s - w] + f > best[s]:
                best[s] = best[s - w] + f
                row[s] = 1
        used.append(row)
    answers = [best[W]] * n
    s = W
    for i in range(n - 1, -1, -1):
        if used[i][s]:
            answers[i] = best[W] - fee[i]
            s -= width[i]
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(*best_without(data[0], data[1], data[2::2], data[3::2]))


main()
