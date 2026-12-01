import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    # i walks sheet A, j walks sheet B. Both sheets are sorted, so the smaller of a[i] and b[j]
    # cannot appear on the other sheet any more: that pointer moves on.
    i, j = 0, 0
    common = []
    while i < n and j < m:
        if a[i] < b[j]:
            i += 1  # viz: skip-a
        elif a[i] > b[j]:
            j += 1  # viz: skip-b
        else:
            common.append(a[i])  # viz: match
            i += 1
            j += 1
    sys.stdout.write(" ".join(map(str, [len(common)] + common)) + "\n")


main()
