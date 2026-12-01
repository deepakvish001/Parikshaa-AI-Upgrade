import sys


# Wrong: compares the two versions as whole strings in dictionary order. "1.10" < "1.9"
# because the character '1' comes before '9', and "1.0" differs from "1".
def compare_versions(a, b):
    if a > b:
        return 1
    if a < b:
        return -1
    return 0


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    c = compare_versions(data[1 + 2 * k], data[2 + 2 * k])
    out.append("FIRST" if c > 0 else "SECOND" if c < 0 else "SAME")
print("\n".join(out))
