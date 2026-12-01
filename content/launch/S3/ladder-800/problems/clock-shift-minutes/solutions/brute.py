import sys

# Moving the clock by d minutes is the same as moving it forward by d mod 1440 minutes,
# because 1440 minutes is a full day. Python's % gives a value from 0 to 1439 even for a
# negative d. Then tick the clock forward 1 minute at a time, like a real clock.


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        hh, mm = map(int, data[1 + 2 * k].split(":"))
        d = int(data[2 + 2 * k])
        for _ in range(d % 1440):
            mm += 1
            if mm == 60:
                mm = 0
                hh += 1
                if hh == 24:
                    hh = 0
        out.append("%02d:%02d" % (hh, mm))
    print("\n".join(out))


main()
