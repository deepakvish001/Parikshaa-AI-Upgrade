import sys

# Bug: correct, but checks every pair: about n * n / 2 = 2 * 10^10 sums when n = 2 * 10^5.
def main():
    data = sys.stdin.buffer.read().split()
    n, target = int(data[0]), int(data[1])
    a = list(map(int, data[2:2 + n]))
    for i in range(n):
        ai = a[i]
        for j in range(i + 1, n):
            if ai + a[j] == target:
                print("YES")
                return
    print("NO")


main()
