import sys


def kth(row, k):
    seen = 0
    for i, c in enumerate(row):
        if c != "_":
            if seen == k:
                return i
            seen += 1
    return -1


def main():
    data = sys.stdin.read().split()
    for case in range(int(data[0])):
        a, b = data[2 * case + 1], data[2 * case + 2]
        ok = True
        k = 0
        while ok:
            i, j = kth(a, k), kth(b, k)
            if i < 0 or j < 0:
                ok = i < 0 and j < 0
                break
            if a[i] != b[j] or (a[i] == "L" and i < j) or (a[i] == "R" and i > j):
                ok = False
            k += 1
        print("YES" if ok else "NO")


main()
