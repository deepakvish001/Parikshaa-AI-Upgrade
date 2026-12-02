import sys


def main():
    data = sys.stdin.buffer.read().split()
    m = int(data[0])
    d = [int(x) for x in data[1:1 + m]]
    # A mistake made on day x comes back on days x + 1, x + 3, x + 7 and x + 21: 4 reviews each.
    days = []
    for x in d:
        days.extend((x + 1, x + 3, x + 7, x + 21))
    days.sort()  # viz: sorted
    # After sorting, equal days stand next to each other: count each run of equal days.
    out = []
    day, cnt = days[0], 1
    for i in range(1, len(days)):
        if days[i] == day:
            cnt += 1  # viz: same
        else:
            out.append(f"{day} {cnt}")
            day, cnt = days[i], 1  # viz: new
    out.append(f"{day} {cnt}")
    sys.stdout.write(str(len(out)) + "\n" + "\n".join(out) + "\n")


main()
