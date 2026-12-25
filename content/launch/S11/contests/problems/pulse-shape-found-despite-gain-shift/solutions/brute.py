import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    s = list(map(int, data[2:2 + n]))
    t = list(map(int, data[2 + n:2 + n + m]))
    known = [(i, v) for i, v in enumerate(t) if v != 0]
    starts = []
    for d in range(n - m + 1):
        j, v = known[0]
        c = s[d + j] - v
        for i, u in known:
            if s[d + i] - u != c:
                break
        else:
            starts.append(d + 1)
    print(len(starts))
    if starts:
        print(*starts)


main()
