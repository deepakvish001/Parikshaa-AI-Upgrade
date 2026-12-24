import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, need = data[0], data[1], data[2]
    roads = [(data[5 + 3 * i], i, data[3 + 3 * i], data[4 + 3 * i]) for i in range(m)]
    label = list(range(n + 1))
    done = spent = 0
    for c, i, u, v in sorted(roads):
        a, b = label[u], label[v]
        if a == b:
            continue
        label = [a if x == b else x for x in label]
        done += 1
        spent += c
        size = {}
        for x in label[1:]:
            size[x] = size.get(x, 0) + 1
        if sum(s * (s - 1) // 2 for s in size.values()) >= need:
            print(done, spent)
            return
    print(-1)


main()
