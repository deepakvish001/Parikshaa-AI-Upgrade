import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # At most n(n-1)/2 = 4498500 shifts for n = 3000: an int is enough in every language.
    shifts = 0
    for i in range(1, n):
        key = a[i]  # take stamp i out; places 0 .. i - 1 are already sorted
        j = i - 1
        while j >= 0 and a[j] > key:  # strictly larger: an equal stamp stays in front of the key
            a[j + 1] = a[j]
            shifts += 1  # viz: shift
            j -= 1
        a[j + 1] = key  # viz: place
    out.append(str(shifts))
    sys.stdout.write("\n".join(out) + "\n")


main()
