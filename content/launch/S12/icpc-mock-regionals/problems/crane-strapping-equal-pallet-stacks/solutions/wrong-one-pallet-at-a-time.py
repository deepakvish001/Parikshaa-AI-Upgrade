import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    tower = []
    out = []
    for i in range(n):
        level, count = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        for _ in range(count):
            tower.append(level)
            while len(tower) >= 2 and tower[-1] == tower[-2]:
                tower.pop()
                tower[-1] += 1
        out.append(len(tower))
    print(*out)


main()
