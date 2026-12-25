import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    nxt = [data[2 + 3 * i] for i in range(n)]
    wait = [data[3 + 3 * i] for i in range(n)]
    grow = [data[4 + 3 * i] for i in range(n)]
    time, who = 0, 0
    for _ in range(k):
        who = 0
        for i in range(1, n):
            if nxt[i] < nxt[who]:
                who = i
        time = nxt[who]
        nxt[who] += wait[who]
        wait[who] += grow[who]
    print(time, who + 1)


main()
