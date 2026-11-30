import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    times = []
    for i in range(n):
        h, m, s = map(int, data[1 + i].split(b":"))
        # Parse once: 1 number, the seconds since midnight, is all a comparison needs.
        sec = h * 3600 + m * 60 + s   # viz: parse
        times.append(sec)
    times.sort()   # viz: sort
    for sec in times:
        out.append(f"{sec // 3600:02d}:{sec // 60 % 60:02d}:{sec % 60:02d}")   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
