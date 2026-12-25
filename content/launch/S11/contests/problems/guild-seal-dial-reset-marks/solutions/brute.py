import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    p, a, v, left, k = data[:5]
    jump = dict(zip(data[5::2], data[6::2]))
    seen = {}
    night = 0
    while night < left:
        if v in seen:
            left = night + (left - night) % (night - seen[v])
            seen = {}
            continue
        seen[v] = night
        v = jump[v] if v in jump else v * a % p
        night += 1
    print(v)


main()
