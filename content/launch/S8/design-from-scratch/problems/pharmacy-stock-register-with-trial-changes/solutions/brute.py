import sys


def main():
    data = iter(sys.stdin.read().split())
    now = {}
    saved = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "set":
            med = int(next(data))
            now[med] = int(next(data))
        elif op == "remove":
            now.pop(int(next(data)), None)
        elif op == "get":
            print(now.get(int(next(data)), -1))
        elif op == "stocked":
            print(len(now))
        elif op == "begin":
            saved.append(dict(now))
        elif not saved:
            print(0)
        else:
            old = saved.pop()
            if op == "rollback":
                now = old
            print(1)


main()
