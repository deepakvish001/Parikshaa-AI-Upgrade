import sys

out = []


def show(a):
    return " ".join(map(str, a)) if a else "EMPTY"


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # Pass 1: build the kept items in 1 walk and put them back into the same list. O(n).
    # Deleting inside the walk (del a[i]) would shift the rest of the list each time.
    kept = [x for x in a if x % d != 0]
    a[:] = kept   # viz: filter
    removed = n - len(a)
    out.append(str(removed))   # viz: emit
    out.append(show(a))   # viz: emit
    # Pass 2: change items in place, through their index.
    for i in range(len(a)):
        if a[i] % 2 == 0:
            a[i] *= 2   # viz: double
    out.append(show(a))   # viz: emit
    sys.stdout.write("\n".join(out) + "\n")


main()
