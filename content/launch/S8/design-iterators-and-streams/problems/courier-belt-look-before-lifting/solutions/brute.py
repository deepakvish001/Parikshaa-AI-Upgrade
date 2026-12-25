import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    items = [int(x) for x in data[2:2 + n]]
    at = 0
    for op in data[2 + n:2 + n + q]:
        if op == "has_next":
            print(1 if at < len(items) else 0)
        elif at >= len(items):
            print(-1)
        else:
            print(items[at])
            if op == "next":
                at += 1


main()
