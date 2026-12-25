import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        w, r, t, d = data[1 + 4 * i : 5 + 4 * i]
        run, answer = 0, -1
        for minute in range(t, t + 3 * (w + r) + d):
            run = run + 1 if minute % (w + r) < w else 0
            if run == d:
                answer = minute + 1
                break
        print(answer)


main()
