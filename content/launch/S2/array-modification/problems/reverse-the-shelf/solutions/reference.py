import sys


def reverse_shelf(a):
    # Reverse a in place: swap the two ends, then walk both indexes inwards.
    left = 0
    right = len(a) - 1
    while left < right:
        tmp = a[left]
        a[left] = a[right]
        a[right] = tmp  # viz: swap
        left += 1
        right -= 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        reverse_shelf(a)
        out.append(" ".join(map(str, a)))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
