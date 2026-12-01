# A different way: write the number as text and multiply its characters one by one.
import sys

data = sys.stdin.read().split()
text = data[0]
prod = 1
for ch in text:
    prod = prod * int(ch)
print(prod)
