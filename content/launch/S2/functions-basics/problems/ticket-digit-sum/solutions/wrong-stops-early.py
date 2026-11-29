import sys


# Wrong: the loop runs while n > 9, so it stops while one digit is still left
# and never adds the first (leftmost) digit.
def digit_sum(n):
    total = 0
    while n > 9:
        total += n % 10
        n //= 10
    return total


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    sa, sb = digit_sum(int(data[1 + 2 * k])), digit_sum(int(data[2 + 2 * k]))
    out.append("FIRST" if sa > sb else "SECOND" if sa < sb else "EQUAL")
print("\n".join(out))
