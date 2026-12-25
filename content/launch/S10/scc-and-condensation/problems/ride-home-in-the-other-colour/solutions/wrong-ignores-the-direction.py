import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    both = [[] for _ in range(n + 1)]
    for i in range(m):
        u, v = int(data[2 + 2 * i]), int(data[3 + 2 * i])
        both[u].append(v)
        both[v].append(u)
    colour = [-1] * (n + 1)
    answer = 0
    for start in range(1, n + 1):
        if colour[start] >= 0:
            continue
        colour[start] = 0
        todo, size, odd = [start], 0, False
        while todo:
            u = todo.pop()
            size += 1
            for v in both[u]:
                if colour[v] < 0:
                    colour[v] = 1 - colour[u]
                    todo.append(v)
                elif colour[v] == colour[u]:
                    odd = True
        if odd:
            answer += size
    print(answer)


main()
