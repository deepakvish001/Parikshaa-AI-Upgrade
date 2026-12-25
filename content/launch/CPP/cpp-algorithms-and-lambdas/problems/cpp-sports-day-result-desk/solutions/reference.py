import sys
from bisect import bisect_left, bisect_right


def main():
    data = sys.stdin.read().split()
    n, q, m, top = map(int, data[:4])
    pos = 4
    done, out_list = [], []
    for i in range(n):
        name, time, house, flag = data[pos], int(data[pos + 1]), int(data[pos + 2]), data[pos + 3]
        pos += 4
        if flag == "1":
            out_list.append(name)
        else:
            done.append((time, i, name, house))
    done.sort()
    times = [d[0] for d in done]
    points = [0] * (m + 1)
    for time, _, name, house in done:
        rank = bisect_left(times, time) + 1
        points[house] += max(0, top - rank + 1)
        print(rank, name)
    for name in out_list:
        print("DQ", name)
    print("houses", *points[1:])
    for _ in range(q):
        low, high = int(data[pos]), int(data[pos + 1])
        pos += 2
        print(bisect_right(times, high) - bisect_left(times, low))


main()
