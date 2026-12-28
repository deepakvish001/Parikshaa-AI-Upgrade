import sys


def play(arrive, need, b, group):
    n = len(arrive)
    left = list(need)
    end = [0] * n
    running = []
    coming = 0
    step = 0
    used = 0
    while coming < n or running:
        step += 1
        if not (group and running):
            while len(running) < b and coming < n and arrive[coming] < step:
                running.append(coming)
                coming += 1
        for i in running:
            left[i] -= 1
            used += 1
            if left[i] == 0:
                end[i] = step
        running = [i for i in running if left[i] > 0]
    return end, used / (b * step)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, b = data[at], data[at + 1]
        at += 2
        arrive, need = data[at:at + n], data[at + n:at + 2 * n]
        at += 2 * n
        one, first_use = play(arrive, need, b, True)
        two, second_use = play(arrive, need, b, False)
        print(*one)
        print(*two)
        print("%.6f %.6f" % (first_use, second_use))


main()
