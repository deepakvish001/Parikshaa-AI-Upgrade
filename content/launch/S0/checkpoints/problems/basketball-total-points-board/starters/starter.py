import sys


def main():
    data = sys.stdin.read().split()
    near = int(data[0])    # near baskets (2 points each) are already read
    far = int(data[1])    # far baskets (3 points each) are already read
    free_throws = int(data[2])    # free throws (1 point each) are already read
    # your code here: find the total and print it


main()
