import sys


def leave_order(length, pos, way, ks):
    # pos[i], way[i] describe porter i + 1. Return a list of (porter, second), one for each k in ks.
    times = []
    for i in range(len(pos)):
        times.append(length - pos[i] if way[i] == "E" else length + pos[i])  # viz: ghost
    order = sorted(range(len(pos)), key=lambda i: times[i])
    times.sort()
    answer = []
    for k in ks:
        answer.append((order[k - 1] + 1, times[k - 1]))  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    n, length, q = int(data[0]), int(data[1]), int(data[2])
    pos = [int(x) for x in data[3:3 + n]]
    way = data[3 + n]
    ks = [int(x) for x in data[4 + n:4 + n + q]]
    for porter, second in leave_order(length, pos, way, ks):
        print(porter, second)


main()
