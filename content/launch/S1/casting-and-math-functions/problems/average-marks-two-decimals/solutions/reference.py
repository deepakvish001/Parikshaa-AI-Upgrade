import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    total = a + b + c                                    # viz: sum
    avg = total / 3.0                                    # viz: average
    print(f"{avg:.2f}")                                  # viz: print


main()
