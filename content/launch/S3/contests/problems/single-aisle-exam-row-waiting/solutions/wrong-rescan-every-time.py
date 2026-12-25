import sys


def main():
    data = sys.stdin.read().split()
    t = [int(x) for x in data[1:]]
    total = 0
    for i in range(len(t)):
        leave = t[i]
        for j in range(i):
            leave = max(leave, t[j])
        total += leave - t[i]
    print(total)


main()
