import sys


def board(queue, k):
    taken = []
    for name in queue:
        if len(taken) == k:
            break
        taken.append(name)
    return taken


def line(names):
    return " ".join(names) if names else "-"


def main():
    data = sys.stdin.read().split()
    n, b = int(data[0]), int(data[1])
    queue = iter(data[2:2 + n])
    for k in data[2 + n:2 + n + b]:
        print(line(board(queue, int(k))))
    print(line(list(queue)))


main()
