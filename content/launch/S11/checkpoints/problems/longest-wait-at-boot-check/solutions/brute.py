import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    q = data[0]
    count = {}
    for i in range(q):
        t, k = data[1 + 2 * i], data[2 + 2 * i]
        count[t] = count.get(t, 0) + k
        done = 0
        worst = 0
        for minute in sorted(count):
            if count[minute]:
                start = max(minute, done + 1)
                done = start + count[minute] - 1
                worst = max(worst, done - minute)
        print(worst)


main()
