import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    nxt = [0] + [int(x) for x in data[2:n + 2]]
    for i in range(q):
        a, b = int(data[n + 2 + 2 * i]), int(data[n + 3 + 2 * i])
        answer = -1
        for t in range(n + 1):
            if a == b:
                answer = t
                break
            a, b = nxt[a], nxt[b]
        print(answer)


main()
