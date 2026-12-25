import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:n + 2]]
    for k in range(q):
        s, t = int(data[n + 2 + 2 * k]), int(data[n + 3 + 2 * k])
        answer = -1
        for day in range(n + 1):
            if s == t:
                answer = day
                break
            s, t = nxt[s], nxt[t]
        print(answer)


main()
