import sys


def main():
    data = sys.stdin.read().split()
    s = data[2]
    for i in range(int(data[1])):
        t = s[int(data[3 + 2 * i]) - 1:int(data[4 + 2 * i])]
        m = len(t)
        for d in range(1, m + 1):
            if m % d:
                continue
            wrong = 0
            for start in range(d):
                column = t[start::d]
                wrong += len(column) - max(column.count(c) for c in set(column))
            # two copies that differ in one place: one change fixes them
            if wrong <= 1:
                print(d)
                break


main()
