import sys


def main():
    data = iter(sys.stdin.read().split())
    log = []
    for _ in range(int(next(data))):
        op = next(data)
        setting = int(next(data))
        time = int(next(data))
        found = -1
        for s, t, v in log:
            if s == setting and t <= time:
                found = v
        print(found)
        if op == "S":
            log.append((setting, time, int(next(data))))


main()
