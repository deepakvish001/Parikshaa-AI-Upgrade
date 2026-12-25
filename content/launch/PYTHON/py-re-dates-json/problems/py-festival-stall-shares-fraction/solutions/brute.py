import sys


def hcf(a, b):
    while b:
        a, b = b, a % b
    return a


def lowest(p, q):
    g = hcf(abs(p), q)
    return p // g, q // g


rows = sys.stdin.read().split("\n")
for i in range(1, int(rows[0]) + 1):
    parts = [lowest(*map(int, word.split("/"))) for word in rows[i].split()]
    top, bottom = 0, 1
    for p, q in parts:
        top, bottom = lowest(top * q + p * bottom, bottom * q)
    smallest = 1
    for p, q in parts:
        step = smallest
        while smallest % q:
            smallest += step
    packet = 0
    for p, q in parts:
        packet = hcf(packet, smallest // q * p)
    other = lowest(bottom - top, bottom)
    print("%d/%d %d/%d %d %d" % (top, bottom, other[0], other[1], smallest, packet))
