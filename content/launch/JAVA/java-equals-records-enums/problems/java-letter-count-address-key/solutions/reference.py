import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    waiting = {}
    for i in range(data[0]):
        t, a, h = data[1 + 3 * i: 4 + 3 * i]
        key = (a, h)
        if t == 1:
            waiting[key] = waiting.get(key, 0) + 1
            print(waiting[key])
        elif t == 2:
            print(waiting.get(key, 0))
        else:
            print(waiting.pop(key, 0))
    print(len(waiting))


main()
