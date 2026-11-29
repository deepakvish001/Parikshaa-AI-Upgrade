# A different way: the formula (h + 11) % 12 + 1 gives 12, 1, 2, ..., 11 with no if,
# the half of the day is h // 12, and the zero padding comes from a format string.
import sys

data = sys.stdin.read().split()
h, m = int(data[0]), int(data[1])
h12 = (h + 11) % 12 + 1
part = ["AM", "PM"][h // 12]
print("%02d:%02d %s" % (h12, m, part))
