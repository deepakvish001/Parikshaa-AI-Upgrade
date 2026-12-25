import sys


def main():
    data = sys.stdin.read().split()
    near = int(data[0])    # near baskets (2 points each) are already read
    far = int(data[1])    # far baskets (3 points each) are already read
    free_throws = int(data[2])    # free throws (1 point each) are already read
    total = 3 * near + 2 * far + free_throws  # viz: s1
    print(f"Points: {total}")  # viz: s2


main()
