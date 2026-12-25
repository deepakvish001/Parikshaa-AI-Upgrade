import sys


def possible(n, c, a, d):
    line = []
    for step in range(4 * n):
        if a[step % n]:
            line.append([step + d, a[step % n]])
        room = c
        while line and room:
            used = min(room, line[0][1])
            line[0][1] -= used
            room -= used
            if not line[0][1]:
                line.pop(0)
        if line and line[0][0] <= step:
            return False
    return True


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, c = data[:3]
    a = data[3:3 + n]
    for i in range(q):
        j, x = data[3 + n + 2 * i:5 + n + 2 * i]
        a[j - 1] = x
        answer = -1
        if sum(a) <= n * c:
            d = 0
            while not possible(n, c, a, d):
                d += 1
            answer = d
        print(answer)


main()
