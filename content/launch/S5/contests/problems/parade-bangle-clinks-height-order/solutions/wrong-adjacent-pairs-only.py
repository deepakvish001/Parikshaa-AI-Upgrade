def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[1:1 + n]
    b = data[1 + n:]
    print(sum(b[i] * b[i + 1] for i in range(n - 1) if h[i] > h[i + 1]))


import sys

main()
