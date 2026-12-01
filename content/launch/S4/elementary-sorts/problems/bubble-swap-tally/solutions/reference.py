import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # At most n(n-1)/2 = 1999000 swaps for n = 2000: an int is enough in every language.
    swaps = 0
    p = 0
    end = n - 1  # this pass compares the neighbour pairs (0, 1) .. (end - 1, end)
    while True:
        p += 1
        swapped = False
        for j in range(end):
            if a[j] > a[j + 1]:  # strictly larger: equal neighbours stay where they are
                a[j], a[j + 1] = a[j + 1], a[j]
                swaps += 1  # viz: swap
                swapped = True
        if not swapped:  # viz: pass
            break
        end -= 1  # the largest of the rest is now at place end, so the next pass stops before it
    out.append(str(swaps))
    sys.stdout.write("\n".join(out) + "\n")


main()
