import sys

MINUTES = 1440  # minutes 0..1439 in one day


def to_minutes(text):
    # "HH:MM" -> minutes after midnight. "10:30" is 10 * 60 + 30 = 630, not 1030.
    return int(text[0:2]) * 60 + int(text[3:5])


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # diff[x]: how the number of trains at the station changes at minute x.
    diff = [0] * (MINUTES + 1)
    for k in range(n):
        a = to_minutes(data[1 + 2 * k].decode())
        d = to_minutes(data[2 + 2 * k].decode())
        diff[a] += 1  # busy from minute a ...
        diff[d] -= 1  # viz: mark
    cur = 0
    best = 0
    for m in range(MINUTES):
        if diff[m] != 0:
            cur += diff[m]
            best = max(best, cur)  # viz: change
    sys.stdout.write(str(best) + "\n")


main()
