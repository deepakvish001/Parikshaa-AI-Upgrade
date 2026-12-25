import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    boats = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    seen = [False] * n
    sizes = []
    for s in range(n):
        if seen[s]:
            continue
        seen[s] = True
        todo = [s]
        size = 0
        while todo:
            i = todo.pop()
            size += 1
            for j in range(n):
                if not seen[j] and abs(boats[i][0] - boats[j][0]) <= X and abs(boats[i][1] - boats[j][1]) <= Y:
                    seen[j] = True
                    todo.append(j)
        sizes.append(size)
    print(len(sizes), max(sizes))


main()
