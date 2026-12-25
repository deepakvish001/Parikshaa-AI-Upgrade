import sys


def possible_starters(n, k, a, b, who, minute):
    # friendship i joins a[i] and b[i]; who[j] first heard at minute[j]. Return the starters in order.
    near = [[] for _ in range(n + 1)]
    for x, y in zip(a, b):
        near[x].append(y)
        near[y].append(x)
    fits = [0] * (n + 1)
    for j in range(k):
        heard = [-1] * (n + 1)
        heard[who[j]] = 0
        line = [who[j]]
        for x in line:
            step = heard[x] + 1
            for y in near[x]:
                if heard[y] < 0:
                    heard[y] = step
                    line.append(y)
        for x in line:
            if heard[x] <= minute[j]:
                fits[x] += 1  # viz: fit
    return [x for x in range(1, n + 1) if fits[x] == k]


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
