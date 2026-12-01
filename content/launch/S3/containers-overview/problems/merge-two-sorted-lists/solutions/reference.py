import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    b = [int(t) for t in data[2 + n:2 + n + m]]
    i = j = 0
    # Both lists are sorted, so the smallest number not yet printed is a[i] or b[j].
    while i < n and j < m:
        if a[i] <= b[j]:
            out.append(str(a[i]))   # viz: take-a
            i += 1
        else:
            out.append(str(b[j]))   # viz: take-b
            j += 1
    # One list is used up; the rest of the other one is already in order.
    while i < n:
        out.append(str(a[i]))   # viz: tail
        i += 1
    while j < m:
        out.append(str(b[j]))   # viz: tail
        j += 1
    sys.stdout.write(" ".join(out) + "\n")


main()
