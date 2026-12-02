import sys

# Mistake: pools everything, as if any unit could stand in for any other:
# (all stock + k) // (units per hamper). But 1 item can be short while another is spare.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
b = [int(v) for v in data[2 + n:2 + 2 * n]]
print((sum(b) + k) // sum(a))
