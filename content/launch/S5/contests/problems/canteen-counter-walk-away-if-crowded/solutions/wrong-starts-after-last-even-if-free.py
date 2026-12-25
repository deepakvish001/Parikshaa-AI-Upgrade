import sys
from collections import deque


def food_minutes(t, d, p):
    # Return the ready minute of every student, or -1 for one who walks away.
    line = deque()
    ready = []
    last = 0
    for i in range(len(t)):
        while line and line[0] <= t[i]:
            line.popleft()  # viz: leave
        if len(line) > p[i]:
            ready.append(-1)  # viz: skip
        else:
            start = last if last else t[i]
            last = start + d[i]
            line.append(start + d[i])  # viz: join
            ready.append(start + d[i])
    return ready


def main():
    data = list(map(int, sys.stdin.read().split()))
    print("\n".join(map(str, food_minutes(data[1::3], data[2::3], data[3::3]))))


main()
