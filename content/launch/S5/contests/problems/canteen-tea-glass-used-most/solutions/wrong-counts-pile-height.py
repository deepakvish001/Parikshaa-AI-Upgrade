import sys


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    depth = 0
    rises = {}
    for i in range(q):
        if data[1 + 2 * i] == "1":
            depth += 1
            rises[depth] = rises.get(depth, 0) + 1
        else:
            depth -= 1
    print(len(rises), max(rises.values()))


main()
