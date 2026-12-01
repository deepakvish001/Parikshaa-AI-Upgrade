import sys

out = []
DAY = 24 * 60  # 1440 minutes in a day


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(t):
        hh, mm = data[1 + 2 * k].split(b":")
        d = int(data[2 + 2 * k])
        now = int(hh) * 60 + int(mm)
        # Python's % is never negative for a positive divisor: -30 % 1440 == 1410.
        new = (now + d) % DAY                                                  # viz: shift
        out.append(f"{new // 60:02d}:{new % 60:02d}")                          # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
