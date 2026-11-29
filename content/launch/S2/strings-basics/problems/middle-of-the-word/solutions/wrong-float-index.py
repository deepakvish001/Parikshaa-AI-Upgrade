import sys


# Wrong: in Python 3, n / 2 is a float (2.5, 2.0), and a float cannot be an index,
# so s[mid] raises TypeError.
def middle_part(s):
    n = len(s)
    mid = n / 2
    if n % 2 == 1:
        return s[mid]
    return s[mid - 1] + s[mid]


data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(middle_part(data[1 + k]) for k in range(t)))
