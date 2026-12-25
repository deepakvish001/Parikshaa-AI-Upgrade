import sys


def possible_starters(n, k, a, b, who, minute):
    # friendship i joins a[i] and b[i]; who[j] first heard at minute[j]. Return the starters in order.
    near = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        near[x].append(y)
        near[y].append(x)
    heard = [-1] * (n + 1)
    nearest = [0] * (n + 1)
    line = []
    for j in range(k):
        heard[who[j]] = 0
        nearest[who[j]] = minute[j]
        line.append(who[j])
    for x in line:
        for y in near[x]:
            if heard[y] < 0:
                heard[y] = heard[x] + 1
                nearest[y] = nearest[x]
                line.append(y)
    return [x for x in range(1, n + 1) if heard[x] == nearest[x]]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, m, k = data[0], data[1], data[2]
    end = 3 + 2 * m
    a = data[3:end:2]
    b = data[4:end:2]
    who = data[end::2]
    minute = data[end + 1::2]
    fits = possible_starters(n, k, a, b, who, minute)
    print(len(fits))
    if fits:
        print(*fits)


main()
