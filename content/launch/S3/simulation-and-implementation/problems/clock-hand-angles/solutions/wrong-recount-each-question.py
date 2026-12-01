import sys

# Bug: correct, but answers every count question by walking all 1440 minute
# marks again. With 100000 count questions that is 1.44*10^8 angle computations
# in Python: far too slow. The table of 361 counts should be built once.
def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])

    def half_angle(hh, mm):
        d = abs(60 * (hh % 12) + mm - 12 * mm)
        return min(d, 720 - d)

    out = []
    for i in range(q):
        kind, s = data[1 + 2 * i].decode(), data[2 + 2 * i].decode()
        if kind == "T":
            x = half_angle(int(s[:2]), int(s[3:]))
            out.append(str(x // 2) if x % 2 == 0 else f"{x // 2}.5")
        else:
            a = 2 * int(s.split(".")[0]) + (1 if "." in s else 0)
            cnt = 0
            for h in range(24):
                for m in range(60):
                    if half_angle(h, m) == a:
                        cnt += 1
            out.append(str(cnt))
    sys.stdout.write("\n".join(out) + "\n")


main()
