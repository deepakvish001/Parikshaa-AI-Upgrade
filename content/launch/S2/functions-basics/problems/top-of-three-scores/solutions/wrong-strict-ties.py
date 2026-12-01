import sys


# Wrong: uses strict > on both sides, so when the two biggest scores are equal
# neither a nor b "wins" and the code falls through to c.
def max_of_three(a, b, c):
    if a > b and a > c:
        return a
    if b > a and b > c:
        return b
    return c


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b, c = (int(x) for x in data[1 + 3 * k: 4 + 3 * k])
    out.append(str(max_of_three(a, b, c)))
print("\n".join(out))
