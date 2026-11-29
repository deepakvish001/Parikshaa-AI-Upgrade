import sys

x = int(sys.stdin.read().split()[0])
if x > 1000000:
    tax = x * 20 // 100        # the whole income at the top slab's rate, even the free first 300000
elif x > 700000:
    tax = x * 10 // 100
elif x > 300000:
    tax = x * 5 // 100
else:
    tax = 0
print(tax)
