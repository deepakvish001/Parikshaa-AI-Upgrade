import sys


def main():
    data = sys.stdin.read().split()
    late = {}
    i = 1
    while i < len(data):
        if data[i] == "delay":
            t = int(data[i + 1])
            late[t] = late.get(t, 0) + int(data[i + 2])
            i += 3
        elif data[i] == "arrive":
            late.pop(int(data[i + 1]), None)
            i += 2
        else:
            order = sorted(late, key=lambda train: (-late[train], train))
            if order:
                print(*order[:3])
            else:
                print(-1)
            i += 1


main()
