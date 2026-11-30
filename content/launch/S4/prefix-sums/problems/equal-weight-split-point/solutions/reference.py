import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # pre[i] = total of plots 1..i; pre[0] = 0. Python ints never overflow; C++ and Java need 64 bits.
    pre = [0] * (n + 1)
    for i in range(1, n + 1):
        pre[i] = pre[i - 1] + a[i - 1]   # viz: build
    answer = -1
    for i in range(1, n + 1):
        # Plot i goes to the school: it is on neither side.
        left = pre[i - 1]           # plots 1..i-1
        right = pre[n] - pre[i]     # plots i+1..n
        if left == right:   # viz: check
            answer = i
            break                   # the first fair plot, so stop here
    print(answer)


main()
