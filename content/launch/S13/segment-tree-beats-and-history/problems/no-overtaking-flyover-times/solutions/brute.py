import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    time, now = [], 0
    for c in data[2]:
        now += int(c)
        time.append(now)
    at = 3
    for _ in range(q):
        l, r = int(data[at + 1]), int(data[at + 2])
        if data[at] == "1":
            time[l - 1:r] = [max(time[l - 1:i + 1]) for i in range(l - 1, r)]
        elif data[at] == "2":
            for i in range(l - 1, r):
                time[i] += int(data[at + 3])
            at += 1
        else:
            print(sum(time[l - 1:r]))
        at += 3


main()
