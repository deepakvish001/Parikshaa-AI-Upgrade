import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    types = data[n]
    answer = []
    for v in range(1, n + 1):
        line = ""
        while v:
            line = types[v - 1] + line
            v = parent[v]
        size = len(line)
        answer.append(len({line[i:j] for i in range(size) for j in range(i + 1, size + 1)}))
    print(*answer)


main()
