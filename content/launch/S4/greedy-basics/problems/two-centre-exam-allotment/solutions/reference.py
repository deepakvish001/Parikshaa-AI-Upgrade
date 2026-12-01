import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:4 * n + 1:2]]
    b = [int(x) for x in data[2:4 * n + 1:2]]
    # Send everyone to centre B first. Moving student i to A then changes the total by d[i] = a[i] - b[i].
    total = 0
    d = []
    for i in range(2 * n):
        total += b[i]
        d.append(a[i] - b[i])   # viz: diff
    # Exactly n students must move to A: move the n with the smallest d (the biggest savings).
    d.sort()
    for k in range(n):
        total += d[k]   # viz: move
    print(total)


main()
