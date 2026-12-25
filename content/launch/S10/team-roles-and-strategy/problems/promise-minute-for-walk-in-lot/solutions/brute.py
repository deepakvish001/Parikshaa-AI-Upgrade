import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    lots = sorted(zip(data[2 + n:2 + 2 * n], data[2:2 + n]))
    answer = []
    for x in data[2 + 2 * n:]:
        best = -1
        for place in range(n + 1):
            clock = 0
            good = True
            new_end = 0
            for i, (cut, need) in enumerate(lots):
                if i == place:
                    clock += x
                    new_end = clock
                clock += need
                if clock > cut:
                    good = False
                    break
            if place == n:
                new_end = clock + x
            if good and (best < 0 or new_end < best):
                best = new_end
        answer.append(best)
    print(*answer)


main()
