import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    pos = 1
    # day counts the closed days. best and best_day change only on a strictly bigger day,
    # so a tie keeps the earlier day. Python integers never overflow.
    day = 0
    total = 0
    best = 0
    best_day = 0
    for _ in range(q):
        if data[pos] == b"1":
            x = int(data[pos + 1])
            pos += 2
            day += 1
            total += x
            if x > best:
                best = x
                best_day = day
            out.append(str(total))                                             # viz: sale
        else:
            pos += 1
            out.append(f"{best} {best_day}")                                   # viz: best
    # 1 answer per line, written once.
    sys.stdout.write("\n".join(out) + "\n")


main()
