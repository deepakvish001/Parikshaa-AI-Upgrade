import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, px, py = data[:3]
    far = []
    for i in range(n):
        a = data[3 + 2 * i] - px
        b = data[4 + 2 * i] - py
        far.append(a * a + b * b)
    near = [i + 1 for i in range(n) if not any(other < far[i] for other in far)]
    print(near[0], len(near))


main()
