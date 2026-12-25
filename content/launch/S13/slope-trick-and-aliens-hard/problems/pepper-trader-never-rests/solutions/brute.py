import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    step = data[1]
    here = {0: 0}
    for post in data[2:]:
        there = {}
        for mark, paid in here.items():
            for new in (mark - step, mark + step):
                cost = paid + abs(new - post)
                if new not in there or cost < there[new]:
                    there[new] = cost
        here = there
    print(min(here.values()))


main()
