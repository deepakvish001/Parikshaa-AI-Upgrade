import sys

# Mistake: takes box i away from its own side but leaves every later box on its old side,
# as if the boxes after it did not move.
data = sys.stdin.buffer.read().split()
n = int(data[0])
w = [int(x) for x in data[1:1 + n]]
odd_total = sum(w[0::2])
even_total = sum(w[1::2])
count = 0
for i in range(1, n + 1):
    x = w[i - 1]
    new_odd = odd_total - (x if i % 2 == 1 else 0)
    new_even = even_total - (x if i % 2 == 0 else 0)
    if new_odd == new_even:
        count += 1
print(count)
