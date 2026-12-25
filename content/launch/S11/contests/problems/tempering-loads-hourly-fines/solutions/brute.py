import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    fine = data[2:]
    size = [0] * k
    total = [0] * k
    best = [None]

    def place(i, used):
        if i == n:
            cost = sum(size[g] * total[g] for g in range(used))
            if best[0] is None or cost < best[0]:
                best[0] = cost
            return
        for g in range(min(used + 1, k)):
            size[g] += 1
            total[g] += fine[i]
            place(i + 1, max(used, g + 1))
            size[g] -= 1
            total[g] -= fine[i]

    place(0, 0)
    print(best[0])


main()
