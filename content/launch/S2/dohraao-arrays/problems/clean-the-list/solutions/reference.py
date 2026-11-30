import sys


def clean_list(a, n):
    # Copy every reading we keep to box w, the next free box at the front. Returns how many were kept.
    w = 0
    for i in range(n):
        if a[i] < 0:
            continue  # viz: skip
        a[w] = a[i]  # viz: keep
        w += 1
    return w


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    w = clean_list(a, n)
    sys.stdout.write(str(w) + "\n" + " ".join(map(str, a[:w])) + "\n")


main()
