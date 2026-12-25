import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    h = data[1:1 + n]
    b = data[1 + n:]
    total = 0
    for i in range(n):
        for j in range(i + 1, n):
            if h[i] > h[j]:
                total += b[i] * b[j]
    print(total)

main()
