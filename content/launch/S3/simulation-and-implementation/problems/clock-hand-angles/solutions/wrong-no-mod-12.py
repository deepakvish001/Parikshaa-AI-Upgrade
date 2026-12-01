import sys

# Bug: uses the 24-hour hh as it is. At 15:15 the hour hand is put at
# 15 * 30 = 450 degrees, more than a full turn, and the "smaller angle" step
# min(d, 360 - d) then goes negative.
def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])

    def half_angle(hh, mm):
        d = abs(60 * hh + mm - 12 * mm)
        return min(d, 720 - d)

    def show(x):
        return str(x // 2) if x % 2 == 0 else f"{x // 2}.5"

    count = {}
    for h in range(24):
        for m in range(60):
            x = half_angle(h, m)
            count[x] = count.get(x, 0) + 1
    out = []
    for i in range(q):
        kind, s = data[1 + 2 * i].decode(), data[2 + 2 * i].decode()
        if kind == "T":
            out.append(show(half_angle(int(s[:2]), int(s[3:]))))
        else:
            a = 2 * int(s.split(".")[0]) + (1 if "." in s else 0)
            out.append(str(count.get(a, 0)))
    sys.stdout.write("\n".join(out) + "\n")


main()
