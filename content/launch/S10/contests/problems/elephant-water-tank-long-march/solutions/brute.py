import sys


def main():
    data = sys.stdin.read().split()
    n, q, cap = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    pos = 3 + n
    for _ in range(q):
        kind, i, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        if kind == 1:
            a[i - 1] = v
            continue
        water, answer = v, -1
        for j in range(i - 1, n):
            water = min(cap, water + a[j])
            if water < 0:
                answer = j + 1
                break
        print(answer)


main()
