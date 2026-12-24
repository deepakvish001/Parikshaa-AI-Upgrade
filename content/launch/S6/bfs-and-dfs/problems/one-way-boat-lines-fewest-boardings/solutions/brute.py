import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, count = data[0], data[1]
    at = 2
    lines = []
    for _ in range(count):
        c = data[at]
        lines.append(data[at + 1 : at + 1 + c])
        at += c + 1
    reached = {1}
    boards = 0
    while n not in reached:
        new = set(reached)
        for line in lines:
            for i in range(len(line)):
                if line[i] in reached:
                    for j in range(i + 1, len(line)):
                        new.add(line[j])
        if new == reached:
            print(-1)
            return
        reached = new
        boards += 1
    print(boards)


main()
