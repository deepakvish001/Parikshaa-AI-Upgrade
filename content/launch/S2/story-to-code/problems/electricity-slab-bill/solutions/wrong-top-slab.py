import sys


# Wrong: finds the top slab the meter reached and charges EVERY unit at that rate,
# so 180 units cost 5 * 180 instead of 3 * 100 + 5 * 80.
def bill_for(u):
    if u <= 100:
        bill = 3 * u
    elif u <= 300:
        bill = 5 * u
    else:
        bill = 8 * u
    return bill + 50


data = sys.stdin.buffer.read().split()
n = int(data[0])
units = [int(x) for x in data[1:1 + n]]
print(" ".join(str(bill_for(u)) for u in units))
