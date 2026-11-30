import sys
from itertools import permutations

out = []


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    # itertools.permutations yields the orders in the order of its input positions, so it
    # gives lexicographic order only if the input is sorted first.
    names = sorted(data[1:1 + n])                                 # viz: sort
    count = 0
    for p in permutations(names):
        count += 1
        out.append(" ".join(p))                                   # viz: order
    out.append(str(count))                                        # viz: count
    sys.stdout.write("\n".join(out) + "\n")


main()
