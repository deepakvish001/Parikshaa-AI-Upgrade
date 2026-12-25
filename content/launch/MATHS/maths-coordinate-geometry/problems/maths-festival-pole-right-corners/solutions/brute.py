import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    p = [(int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)]
    total, pole, best = 0, 1, 0
    for i in range(n):
        ax, ay = p[i]
        arms = [(p[j][0] - ax, p[j][1] - ay) for j in range(n) if j != i]
        here = 0
        for j in range(len(arms)):
            u, v = arms[j]
            for k in range(j):
                if u * arms[k][0] + v * arms[k][1] == 0:
                    here += 1
        total += here
        if here > best:
            pole, best = i + 1, here
    print(total, pole, best)


main()
