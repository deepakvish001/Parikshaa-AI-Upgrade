import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        if n <= 2:
            # Move 1 tent onto the other (or there is only 1 tent): spread 0.
            best = 0
        else:
            a.sort()
            # Only moving the westmost or the eastmost tent can shrink the spread.
            # The moved tent goes inside the others, so it adds nothing.
            drop_min = a[-1] - a[1]                                            # viz: drop-min
            drop_max = a[-2] - a[0]                                            # viz: drop-max
            best = min(drop_min, drop_max)
        out.append(str(best))                                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
