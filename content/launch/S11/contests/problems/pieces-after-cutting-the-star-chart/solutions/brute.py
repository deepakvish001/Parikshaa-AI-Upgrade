import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    cuts = [data[1 + 4 * i: 5 + 4 * i] for i in range(n)]
    group = list(range(n))
    crossings = 0
    for i in range(n):
        for j in range(n):
            a, b = cuts[i], cuts[j]
            if a[1] == a[3] and b[0] == b[2] and a[0] < b[0] < a[2] and b[1] < a[1] < b[3]:
                crossings += 1
                old, new = group[i], group[j]
                if old != new:
                    for k in range(n):
                        if group[k] == old:
                            group[k] = new
    print(crossings - n + len(set(group)) + 1)


main()
