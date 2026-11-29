import sys


def is_leap(y):
    # Check 400 first, then 100, then 4. The order matters.
    if y % 400 == 0:
        return True
    if y % 100 == 0:
        return False
    return y % 4 == 0


def count_leap_years(y1, y2):
    count = 0
    for y in range(y1, y2 + 1):  # y2 + 1, so the last year y2 is checked too
        if is_leap(y):
            count += 1  # viz: leap
    return count


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        y1, y2 = int(data[pos]), int(data[pos + 1])
        pos += 2
        answer = count_leap_years(y1, y2)
        out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
