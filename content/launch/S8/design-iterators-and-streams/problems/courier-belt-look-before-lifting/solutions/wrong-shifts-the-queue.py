import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    waiting = [int(x) for x in data[2:2 + n]]
    for op in data[2 + n:2 + n + q]:
        if op == "has_next":
            print(1 if waiting else 0)
        elif not waiting:
            print(-1)
        else:
            print(waiting[0])
            if op == "next":
                for i in range(1, len(waiting)):
                    waiting[i - 1] = waiting[i]
                waiting.pop()


main()
