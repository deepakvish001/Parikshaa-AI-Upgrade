import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    to = [0] + [int(x) for x in data[2:n + 2]]
    pos = n + 2
    for _ in range(q):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        answer = -1
        for t in range(3 * n + 3):
            if a == b:
                answer = t
                break
            a = to[a]
            b = to[to[b]]
        print(answer)


main()
