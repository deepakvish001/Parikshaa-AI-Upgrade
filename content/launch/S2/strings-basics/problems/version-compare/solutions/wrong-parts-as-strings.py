import sys


# Wrong: splits at the dots correctly and pads missing parts with "0", but compares each part
# as a STRING, so "10" < "9" and "01" < "1".
def compare_versions(a, b):
    pa, pb = a.split("."), b.split(".")
    while len(pa) < len(pb):
        pa.append("0")
    while len(pb) < len(pa):
        pb.append("0")
    for x, y in zip(pa, pb):
        if x != y:
            return 1 if x > y else -1
    return 0


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = compare_versions(data[1 + 2 * k], data[2 + 2 * k])
    out.append("FIRST" if c > 0 else "SECOND" if c < 0 else "SAME")
print("\n".join(out))
