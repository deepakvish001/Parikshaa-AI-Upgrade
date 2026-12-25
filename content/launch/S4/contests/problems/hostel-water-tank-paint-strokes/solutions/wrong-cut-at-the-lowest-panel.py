import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    low = h.index(min(h))
    total = before = 0
    for x in h[low:] + h[:low]:
        total += max(0, x - before)
        before = x
    print(total)


main()
