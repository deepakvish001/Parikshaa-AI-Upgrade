import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    values = [int(x) for x in data[1:]]
    jump = []
    for r in range(n - 1, -1, -1):
        row = values[r * n:(r + 1) * n]
        if (n - 1 - r) % 2 == 1:
            row.reverse()
        jump += row
    last = n * n
    here = {1}
    for k in range(1, last + 1):
        after = set()
        for s in here:
            for t in range(s + 1, min(s + 6, last) + 1):
                after.add(t if jump[t - 1] == -1 else jump[t - 1])
        here = after
        if last in here:
            print(k)
            return
    print(-1)


main()
