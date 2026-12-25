import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    at = 1
    plans = [[]]
    for _ in range(data[0]):
        kind, old = data[at], plans[data[at + 1]]
        at += 2
        if kind in (1, 2, 6):
            x = data[at]
            at += 1
        if kind == 1:
            plans.append([x] + old)
        elif kind == 2:
            plans.append(old + [x])
        elif kind == 3:
            plans.append(old[1:])
        elif kind == 4:
            plans.append(old[:-1])
        elif kind == 5:
            plans.append(old[::-1])
        else:
            load = taken = 0
            for wagon in sorted(old):
                if load + wagon > x:
                    break
                load += wagon
                taken += 1
            print(taken)


main()
