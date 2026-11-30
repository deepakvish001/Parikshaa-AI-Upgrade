import sys

out = []


def next_arrangement(a):
    # Python has no next_permutation. Returns False (and sorts a) when a was the last one.
    n = len(a)
    i = n - 2
    while i >= 0 and a[i] >= a[i + 1]:   # the suffix after i falls (or stays equal)
        i -= 1
    if i < 0:
        a.reverse()                       # last arrangement: wrap to the smallest
        return False
    j = n - 1
    while a[j] <= a[i]:                   # rightmost code bigger than the pivot
        j -= 1
    a[i], a[j] = a[j], a[i]
    a[i + 1:] = a[i + 1:][::-1]           # the suffix still falls: reverse it to rising
    return True


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    moved = next_arrangement(a)                                                # viz: turn
    for k in range(n):
        out.append(str(a[k]))                                                  # viz: put
    res = " ".join(out) + "\n"
    if not moved:
        res += "WRAPPED\n"
    sys.stdout.write(res)


main()
