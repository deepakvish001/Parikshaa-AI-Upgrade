import sys


def lamp_neighbours(x):
    # Return (next larger, next smaller) with as many ones as x inside 30 bits, -1 when there is none.
    full = (1 << 30) - 1

    def step(v):
        low = v & -v
        carried = v + low
        return carried | (((carried ^ v) >> 2) // low)

    larger = step(x)
    if larger > full:
        larger = -1
    smaller = -1
    for i in range(1, 30):
        if x >> i & 1 and not x >> (i - 1) & 1:
            rest = bin(x & ((1 << i) - 1)).count("1")
            smaller = ((x >> (i + 1)) << (i + 1)) | (1 << (i - 1)) | ((1 << rest) - 1)
            break
    return larger, smaller


def main():
    data = sys.stdin.read().split()
    answers = []
    for x in map(int, data[1:]):
        larger, smaller = lamp_neighbours(x)
        answers.append(str(larger) + " " + str(smaller))  # viz: ask
    print("\n".join(answers))


main()
