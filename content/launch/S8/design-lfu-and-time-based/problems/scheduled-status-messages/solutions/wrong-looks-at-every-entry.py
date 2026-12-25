import sys


def main():
    data = iter(sys.stdin.read().split())
    plan = {}
    for _ in range(int(next(data))):
        op = next(data)
        person = int(next(data))
        time = int(next(data))
        entries = plan.setdefault(person, {})
        if op == "S":
            print(1 if time in entries else 0)
            entries[time] = int(next(data))
        elif op == "C":
            print(1 if entries.pop(time, None) is not None else 0)
        else:
            best, status = 0, 0
            for t, s in entries.items():
                if best < t <= time:
                    best, status = t, s
            print(status)


main()
