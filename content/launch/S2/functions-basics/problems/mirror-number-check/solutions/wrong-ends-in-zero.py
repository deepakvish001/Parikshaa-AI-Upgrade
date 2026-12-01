import sys


def reverse_number(n):
    rev = 0
    while n > 0:
        rev = rev * 10 + n % 10
        n //= 10
    return rev


# Wrong: uses the shortcut "a number that ends in 0 can never be a mirror",
# which forgets that 0 itself ends in 0 and reads the same both ways.
def is_mirror(n):
    if n % 10 == 0:
        return False
    return reverse_number(n) == n


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(1, t + 1):
    out.append("YES" if is_mirror(int(data[k])) else "NO")
print("\n".join(out))
