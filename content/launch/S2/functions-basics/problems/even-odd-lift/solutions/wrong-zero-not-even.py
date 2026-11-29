import sys


# Wrong: thinks the ground floor 0 is "neither", so it sends floor 0 to the ODD lift.
def is_even(n):
    if n == 0:
        return False
    return n % 2 == 0


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    out.append("EVEN" if is_even(int(data[1 + k])) else "ODD")
print("\n".join(out))
