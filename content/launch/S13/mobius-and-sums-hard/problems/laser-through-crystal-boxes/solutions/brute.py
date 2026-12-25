import sys


def main():
    n = int(sys.stdin.readline())
    total = 0
    for a in range(1, n + 1):
        for b in range(1, n // a + 1):
            for c in range(1, n // (a * b) + 1):
                # time runs from 0 to a*b*c; wall i of side a is crossed at i*b*c
                moments = {i * b * c for i in range(1, a + 1)}
                moments |= {j * a * c for j in range(1, b + 1)}
                moments |= {k * a * b for k in range(1, c + 1)}
                total += len(moments)
    print(total)


main()
