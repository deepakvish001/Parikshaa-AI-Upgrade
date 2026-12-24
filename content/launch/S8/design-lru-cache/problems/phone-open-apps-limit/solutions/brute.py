import sys


def main():
    data = sys.stdin.read().split()
    limit, q = int(data[0]), int(data[1])
    apps = []
    at = 2
    for _ in range(q):
        op = data[at]
        at += 1
        if op == "P":
            print(apps[-2] if len(apps) > 1 else -1)
            continue
        app = data[at]
        at += 1
        found = -1
        for i in range(len(apps)):
            if apps[i] == app:
                found = i
                break
        if op == "C":
            if found >= 0:
                apps.pop(found)
            print(1 if found >= 0 else 0)
            continue
        closed = -1
        if found >= 0:
            apps.pop(found)
        apps.append(app)
        if len(apps) > limit:
            closed = apps.pop(0)
        print(closed)


main()
