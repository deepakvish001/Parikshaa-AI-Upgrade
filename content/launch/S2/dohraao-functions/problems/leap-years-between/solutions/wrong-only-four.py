import sys


# Wrong: checks only "divisible by 4", so centuries like 1900 and 2100 are counted as leap years.
def is_leap(y):
    return y % 4 == 0


def count_leap_years(y1, y2):
    count = 0
    for y in range(y1, y2 + 1):
        if is_leap(y):
            count += 1
    return count


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    y1, y2 = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(count_leap_years(y1, y2)))
print("\n".join(out))
