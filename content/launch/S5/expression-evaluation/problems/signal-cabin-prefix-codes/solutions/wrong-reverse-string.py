import sys

# Mistake: "prefix is postfix read backwards", so it just reverses the line.
# That also swaps every left and right operand: ab- becomes -ba.
data = sys.stdin.read().split()
t = int(data[0])
print("\n".join(data[1 + q][::-1] for q in range(t)))
