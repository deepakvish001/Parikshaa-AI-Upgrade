import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    total = 0
    for i in range(data[0]):
        code, km = data[1 + 2 * i], data[2 + 2 * i]
        full = 11 + km * 2
        if code == 0:
            name, fare = "full", full
        elif code == 1:
            name, fare = "half", full - full // 2
        elif code == 2:
            name, fare = "senior", full * 7 // 10
        else:
            name, fare = "pass", max(0, km - 10) * 2
        both = max(fare * 2 - 5, 0)
        total += both
        print(name, fare, both)
    print(total)


main()
