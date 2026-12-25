import sys


def record_lows(N, m, a, b):
    reading, day, count = b, 0, 1
    down, down_days = (m - a) % m, 1
    up, up_days = m, 0
    while reading and down:
        if down <= reading:
            times = min(reading // down, (N - 1 - day) // down_days)
            if times == 0:
                break
            day += times * down_days
            reading -= times * down
            count += times  # viz: jump
        elif down > up:
            times = min((down - reading + up - 1) // up, (down - 1) // up)
            down -= times * up
            down_days += times * up_days
        else:
            times = (up - 1) // down
            if times == 0:
                break
            up -= times * down
            up_days += times * down_days
    return count, day


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(*record_lows(*map(int, data[4 * i + 1:4 * i + 5])))


main()
