import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    n, p, q, a, b = data[:5]
    total = 0
    for x in data[5:]:
        u, v = p * abs(x - a), q * abs(x - b)
        if u <= v:
            total += u
            a = x
        else:
            total += v
            b = x
    print(total)

main()
