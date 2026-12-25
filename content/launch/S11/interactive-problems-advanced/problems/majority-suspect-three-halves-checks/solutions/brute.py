import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    counts = {}
    for name in data[1:n + 1]:
        counts[name] = counts.get(name, 0) + 1
    for name, times in counts.items():
        if 2 * times > n:
            print(name)
            return
    print(-1)


main()
