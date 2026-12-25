import sys


def main():
    data = iter(sys.stdin.read().split())
    members = {}
    for _ in range(int(next(data))):
        op = next(data)
        x = int(next(data))
        if op == "join":
            members[x] = int(next(data))
        elif op == "bonus":
            for who in members:
                members[who] += x
        elif op == "get":
            print(members.get(x, -1))
        else:
            print(members.pop(x, -1))


main()
