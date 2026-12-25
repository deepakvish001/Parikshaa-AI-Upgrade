import sys


def main():
    data = sys.stdin.read().split()
    n, limit = int(data[0]), int(data[1])
    start = tuple(int(x) for x in data[2:])
    seen = {start}
    todo = [start]
    while todo:
        row = todo.pop()
        for i in range(n):
            for j in range(i + 1, n):
                if row[i] + row[j] <= limit:
                    new = list(row)
                    new[i], new[j] = new[j], new[i]
                    new = tuple(new)
                    if new not in seen:
                        seen.add(new)
                        todo.append(new)
    print(*min(seen))


main()
