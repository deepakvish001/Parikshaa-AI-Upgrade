import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    u = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    day = [0] * (n + 1)
    today = total = done = 0
    while done < n:
        today += 1
        ready = [(-u[i], i) for i in range(1, n + 1) if not day[i] and (i == 1 or 0 < day[up[i]] < today)]
        ready.sort()
        for _, i in ready[:2]:
            day[i] = today
            total += u[i] * today
            done += 1
    print(total)


main()
