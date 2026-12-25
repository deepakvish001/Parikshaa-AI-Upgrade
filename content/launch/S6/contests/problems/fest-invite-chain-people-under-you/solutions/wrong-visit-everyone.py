import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    for x in data[2:2 + q]:
        todo = [int(x)]
        total = 0
        while todo:
            p = todo.pop()
            total += 1
            for child in (2 * p, 2 * p + 1):
                if child <= n:
                    todo.append(child)
        print(total)


main()
