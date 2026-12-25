import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    groups = {}
    for i in range(n):
        groups.setdefault(data[1 + i], []).append(data[1 + n + i])
    queues = [g[::-1] for g in groups.values()]
    out = []
    for _ in range(n):
        best = -1
        for j in range(len(queues)):
            if queues[j] and (best < 0 or queues[j][-1] < queues[best][-1]):
                best = j
        out.append(queues[best].pop())
    print(*out)


main()
