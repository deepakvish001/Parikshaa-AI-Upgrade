import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:1 + n]]   # h[0..n-1]: pole 1 is h[0]
    best = 0
    # TODO: find the largest (r - l) * min(h[l], h[r]) over all pairs l < r
    sys.stdout.write(str(best) + "\n")


main()
