import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, B = data[:3]
    c = data[3:]
    for length in range(n, 0, -1):
        for l in range(0, n - length + 1):
            run = c[l:l + length]
            if length <= m:
                print(length, l + 1)
                return
            total = sum(run)
            for s in range(0, length - m + 1):
                if total - sum(run[s:s + m]) <= B:
                    print(length, l + 1)
                    return

main()
