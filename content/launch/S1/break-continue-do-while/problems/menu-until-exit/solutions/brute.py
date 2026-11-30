# Cuts the list of choices at the first 0, looks each choice up in a small price table,
# and drops the ones that are not in it. No do-while at all.
import sys

choices = [int(t) for t in sys.stdin.read().split()]
choices = choices[:choices.index(0)]
price = {1: 10, 2: 15, 3: 20}
valid = [price[c] for c in choices if c in price]
print(len(valid), sum(valid))
