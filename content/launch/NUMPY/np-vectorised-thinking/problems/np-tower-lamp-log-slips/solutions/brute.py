import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        a = data[at + 2:at + 2 + n]
        at += 2 + n
        parts = []
        i = 0
        while i < n:
            j = i
            while j < n and a[j] == a[i]:
                j += 1
            left = j - i
            while a[i] != "0" and left > 0:
                take = min(k, left)
                parts.append(a[i] + " " + str(take))
                left -= take
            i = j
        print(" ".join([str(len(parts))] + parts))


main()
