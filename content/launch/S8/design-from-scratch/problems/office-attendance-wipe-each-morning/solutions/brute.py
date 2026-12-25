import sys


def main():
    data = iter(sys.stdin.read().split())
    today = []
    for _ in range(int(next(data))):
        op = next(data)
        if op == "newday":
            today = []
        elif op == "present":
            print(len(today))
        else:
            who = int(next(data))
            minute = int(next(data)) if op == "punch" else -1
            for other, at in today:
                if other == who:
                    print(at)
                    break
            else:
                if op == "punch":
                    today.append((who, minute))
                print(minute)


main()
