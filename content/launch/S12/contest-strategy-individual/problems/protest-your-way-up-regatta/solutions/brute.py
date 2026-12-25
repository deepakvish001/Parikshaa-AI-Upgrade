import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, score, gain, place = data[:4]
    boats = list(zip(data[4::2], data[5::2]))
    for k in range(n + 1):
        mine = score + k * gain
        left = k
        above = 0
        for mark, drop in boats:
            if mark > mine:
                if left > 0 and mark - drop <= mine:
                    left -= 1
                else:
                    above += 1
        if above < place:
            print(k)
            return
    print(-1)


main()
