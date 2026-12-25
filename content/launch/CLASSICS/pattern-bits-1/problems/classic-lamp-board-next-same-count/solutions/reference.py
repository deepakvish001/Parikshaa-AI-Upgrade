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
    if x != full:
        other = step(full ^ x)
        if other <= full:
            smaller = full ^ other
    return larger, smaller


def main():
    data = sys.stdin.read().split()
    answers = []
    for x in map(int, data[1:]):
        larger, smaller = lamp_neighbours(x)
        answers.append(str(larger) + " " + str(smaller))  # viz: ask
    print("\n".join(answers))


main()
