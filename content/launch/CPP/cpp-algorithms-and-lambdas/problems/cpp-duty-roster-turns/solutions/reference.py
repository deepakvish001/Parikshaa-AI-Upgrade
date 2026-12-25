import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    duty = data[2:2 + n]
    at = 2 + n
    for _ in range(q):
        way, k = data[at], int(data[at + 1])
        at += 2
        shift = k % n if way == "F" else (-k) % n
        duty = duty[shift:] + duty[:shift]
        print(duty[0], (n - shift) % n)
    print(" ".join(duty))


main()
