import sys


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        last = {}
        fines = {}
        for i in range(1, n + 1):
            last[(data[pos], data[pos + 1])] = i
            fines[i] = int(data[pos + 2])
            pos += 3
        keep = sorted(last.values())
        print(len(keep), *[f"{i}:{fines[i]}" for i in keep])


main()
