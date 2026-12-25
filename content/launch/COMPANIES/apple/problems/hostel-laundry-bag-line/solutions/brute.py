import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    line = []
    for i in range(n):
        kind, s, c = (int(x) for x in data[2 + 3 * i: 5 + 3 * i])
        at = -1
        for j in range(len(line)):
            if line[j][0] == s:
                at = j
                break
        if kind == 1:
            if at < 0:
                line.append([s, c])
                at = len(line) - 1
            else:
                line[at][1] += c
            if line[at][1] > limit:
                line.append(line.pop(at))
        elif at >= 0:
            line[at][1] -= c
            if line[at][1] <= 0:
                line.pop(at)
    print(len(line))
    for s, c in line:
        print(s, c)


main()
