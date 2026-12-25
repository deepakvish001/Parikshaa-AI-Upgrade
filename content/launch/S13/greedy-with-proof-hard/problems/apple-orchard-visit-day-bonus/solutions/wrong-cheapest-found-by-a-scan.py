import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    m, n = data[0], data[1]
    due = [[] for _ in range(m + 1)]
    for i in range(n):
        due[data[2 + m + 2 * i]].append(data[3 + m + 2 * i])
    groups, days, able = [], [], 0
    for t in range(1, m + 1):
        for pay in due[t]:
            groups.append(pay)
            groups.sort(key=lambda x: -x)
            if len(groups) > t:
                groups.pop()
    for t in range(m, 0, -1):
        able += len(due[t])
        days.append(data[1 + t])
        days.sort(key=lambda x: -x)
        if len(days) > able:
            days.pop()
    print(sum(groups) + sum(days))


main()
