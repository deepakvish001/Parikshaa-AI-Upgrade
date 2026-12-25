import sys


def main():
    data = sys.stdin.read().split()
    s, t, limit = data[0], data[1], int(data[2])
    roll = (s * (limit // len(s) + 1))[:limit]
    count = at = 0
    while True:
        at = roll.find(t, at)
        if at < 0:
            break
        count += 1
        at += len(t)
    print(count)


main()
