import sys


def most_equal(w, k):
    # Return the largest number of parcels that can have the same weight.
    w = sorted(w)
    left = 0
    total = 0
    best = 0
    top = w[-1]
    spent = 0
    for value in reversed(w):
        spent += top - value
        if spent > k:
            break
        best += 1
    return best


def main():
    data = sys.stdin.read().split()
    k = int(data[1])
    print(most_equal([int(x) for x in data[2:]], k))


main()
