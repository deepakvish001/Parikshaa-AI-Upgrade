import sys


def main():
    data = sys.stdin.read().split()
    for word in data[1:]:
        kept = [int(c) for c in word if c != "0"][::-1]
        total = 0
        for i, digit in enumerate(kept):
            product = digit * [1, 2, 3][i % 3]
            total += sum(int(c) for c in str(product))
        for d in range(10):
            if (total + d) % 10 == 0:
                print(d)
                break


main()
