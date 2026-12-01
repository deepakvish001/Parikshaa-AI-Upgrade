import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    t = sorted(int(v) for v in data[2:2 + n])   # the times, smallest first
    count = 0
    for i in range(n - 2):
        need = x - t[i]   # the other 2 questions must take less than this
        l, r = i + 1, n - 1
        while l < r:
            if t[l] + t[r] < need:
                count += r - l   # viz: take
                l += 1
            else:
                r -= 1   # viz: drop
    sys.stdout.write(str(count) + "\n")


main()
