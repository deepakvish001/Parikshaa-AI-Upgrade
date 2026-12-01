import sys


# Wrong: treats the end of a slice as included and writes the last index (s[3:4] for the
# month), so every piece loses its last character: 2026/11/29 becomes 202/1/2.
def reformat_date(s):
    day = s[0:1]
    month = s[3:4]
    year = s[6:9]
    return year + "/" + month + "/" + day


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(reformat_date(data[1 + k]) for k in range(t)))
