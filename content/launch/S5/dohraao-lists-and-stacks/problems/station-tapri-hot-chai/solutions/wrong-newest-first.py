import sys

# Gives each customer the NEWEST hot glass (a stack) instead of the oldest one.
# The newest glass is always hot if any glass is, so it never sells a cold glass,
# but it sells the wrong glass and leaves the older ones to go cold.


def main():
    data = sys.stdin.buffer.read().split()
    n, h = int(data[0]), int(data[1])
    tray = []
    out = []
    pos = 2
    for _ in range(n):
        kind, t = data[pos], int(data[pos + 1])
        pos += 2
        if kind == b"G":
            tray.append(t)
        else:
            if tray and t - tray[-1] <= h:
                out.append(str(tray.pop()))
            else:
                tray.clear()  # the newest is cold, so all of them are
                out.append("-1")
    sys.stdout.write("\n".join(out) + "\n")


main()
