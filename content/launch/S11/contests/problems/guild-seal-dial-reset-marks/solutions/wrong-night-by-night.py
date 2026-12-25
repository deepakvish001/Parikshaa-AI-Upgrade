import sys

def main():
    data = list(map(int, sys.stdin.read().split()))
    p, a, v, left, k = data[:5]
    jump = dict(zip(data[5::2], data[6::2]))
    for night in range(left):
        v = jump[v] if v in jump else v * a % p
    print(v)


main()
