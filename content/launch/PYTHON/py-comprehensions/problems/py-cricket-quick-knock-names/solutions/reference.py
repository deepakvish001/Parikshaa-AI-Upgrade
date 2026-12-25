import sys


def quick_knocks(records, min_runs):
    return [name for name, runs, balls in records if runs >= min_runs and runs >= balls]


def main():
    data = sys.stdin.read().split()
    n, min_runs = int(data[0]), int(data[1])
    records = [(data[i], int(data[i + 1]), int(data[i + 2])) for i in range(2, 2 + 3 * n, 3)]
    before = list(records)
    names = quick_knocks(records, min_runs)
    if records != before:
        print("records changed")
        return
    if not isinstance(names, list):
        print("not a list")
        return
    print(len(names))
    for name in names:
        print(name)


main()
