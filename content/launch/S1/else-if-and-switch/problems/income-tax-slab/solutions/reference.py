import sys


def main():
    data = sys.stdin.read().split()
    x = int(data[0])                               # viz: read
    if x > 1000000:                                # viz: ladder
        start, base, rate = 1000000, 50000, 20     # slab 4: slabs 2 and 3 are full below it
    elif x > 700000:
        start, base, rate = 700000, 20000, 10      # slab 3: slab 2 is full below it
    elif x > 300000:
        start, base, rate = 300000, 0, 5           # slab 2
    else:
        start, base, rate = 0, 0, 0                # slab 1 is free
    tax = base + (x - start) * rate // 100         # viz: tax
    print(tax)                                     # viz: print


main()
