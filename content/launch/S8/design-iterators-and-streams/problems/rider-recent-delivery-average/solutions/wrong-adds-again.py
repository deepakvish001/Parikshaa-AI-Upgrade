import sys


def main():
    data = sys.stdin.read().split()
    k, q = int(data[0]), int(data[1])
    seen = []
    for x in data[2:2 + q]:
        seen.append(int(x))
        part = seen[-k:]
        total = 0
        for value in part:
            total += value
        print(total // len(part))


main()
