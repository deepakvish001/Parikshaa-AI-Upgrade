import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # Merge the 2 sorted lists with 2 pointers. The merged order is sorted, so equal values come
    # next to each other: a value is new exactly when it differs from the last value counted.
    i, j = 0, 0
    count = 0
    last = 0  # only read when count > 0
    while i < n or j < m:
        if j == m or (i < n and a[i] <= b[j]):
            x = a[i]
            i += 1
        else:
            x = b[j]
            j += 1
        if count > 0 and x == last:
            continue  # viz: same
        count += 1
        last = x  # viz: new
    sys.stdout.write(f"{count}\n")


main()
