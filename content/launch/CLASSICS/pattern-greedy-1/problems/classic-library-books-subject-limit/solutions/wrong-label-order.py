import sys


def best_total(values, labels, m, c):
    order = sorted(range(len(values)), key=lambda i: (labels[i], -values[i]))
    used = {}
    total = 0
    picked = 0
    for i in order:
        have = used.get(labels[i], 0)
        if have < c:  # viz: look
            used[labels[i]] = have + 1
            total += values[i]
            picked += 1
            if picked == m:
                break
    return total


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m, c = data[0], data[1], data[2]
    print(best_total(data[3:3 + n], data[3 + n:], m, c))


main()
