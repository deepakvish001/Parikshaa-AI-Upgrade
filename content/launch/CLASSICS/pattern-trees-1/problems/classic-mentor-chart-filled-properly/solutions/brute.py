import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    kids = [(int(data[2 * i + 1]), int(data[2 * i + 2])) for i in range(n)]
    best = 0
    todo = [(1, 1)]
    while todo:
        node, position = todo.pop()
        best = max(best, position)
        if best > n:
            break
        l, r = kids[node - 1]
        if l:
            todo.append((l, 2 * position))
        if r:
            todo.append((r, 2 * position + 1))
    print("YES" if best == n else "NO")


main()
