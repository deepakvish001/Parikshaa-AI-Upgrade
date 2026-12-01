import sys

out = []


def half_angle(hh, mm):
    # Work in half-degrees so every value is a whole number.
    # Minute hand: 6 degrees per minute = 12 * mm. Hour hand: 30 degrees per hour
    # on a 12-hour dial plus half a degree per minute = 60 * (hh % 12) + mm.
    d = abs(60 * (hh % 12) + mm - 12 * mm)
    return min(d, 720 - d)  # the smaller of the 2 angles


def show(x):
    # x half-degrees as an exact number: "97" or "97.5", never a float.
    return str(x // 2) if x % 2 == 0 else f"{x // 2}.5"


def parse_angle(s):
    if "." in s:
        return 2 * int(s.split(".")[0]) + 1
    return 2 * int(s)


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    # How many of the 1440 minute marks of a day give each angle: built once.
    count = [0] * 361
    for h in range(24):
        for m in range(60):
            count[half_angle(h, m)] += 1
    pos = 1
    for _ in range(q):
        kind, s = data[pos].decode(), data[pos + 1].decode()
        pos += 2
        if kind == "T":
            hh, mm = int(s[:2]), int(s[3:])
            hour, minute = 60 * (hh % 12) + mm, 12 * mm
            text = show(half_angle(hh, mm))
            out.append(text)                                                   # viz: time
        else:
            a = parse_angle(s)
            cnt = count[a]
            out.append(str(cnt))                                               # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
