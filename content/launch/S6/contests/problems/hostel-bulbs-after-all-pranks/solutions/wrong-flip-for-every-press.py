import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    below = [[] for _ in range(n + 1)]
    for i in range(2, n + 1):
        below[int(data[i])].append(i)
    bulbs = [0] + [int(ch) for ch in data[n + 1]]
    for x in data[n + 2:n + 2 + q]:
        stack = [int(x)]
        while stack:
            room = stack.pop()
            bulbs[room] = 1 - bulbs[room]
            stack.extend(below[room])
    print("".join(map(str, bulbs[1:])))


main()
