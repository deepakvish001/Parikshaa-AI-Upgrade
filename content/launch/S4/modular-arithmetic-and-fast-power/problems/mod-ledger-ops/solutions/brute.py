import sys

# Plainly correct: keep the true value as an exact Python integer (it can grow huge and go
# negative), and print its remainder after every operation. Python's % gives 0..M - 1 even
# for a negative value. Fine for small tests only, because the true value keeps growing.
data = sys.stdin.read().split()
q = int(data[0])
M = 1000000007
true_value = 0
lines = []
for i in range(q):
    op, x = data[1 + 2 * i], int(data[2 + 2 * i])
    if op == "+":
        true_value += x
    elif op == "-":
        true_value -= x
    else:
        true_value *= x
    lines.append(str(true_value % M))
print("\n".join(lines))
