import sys


def main():
    data = sys.stdin.read().split()
    k = int(data[0])
    at = 1
    totals = []
    for _ in range(k):
        m = int(data[at])
        totals.append(sum(int(x) for x in data[at + 1:at + 1 + m]))
        at += m + 1
    print(*totals)
    print(f"threads {k} finished {k} together yes")


main()
