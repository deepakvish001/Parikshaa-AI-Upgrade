import sys

NO_PRICE = sys.maxsize


# Wrong: updates second only when a new lowest price arrives. A price that lands between
# first and second (like 300 between 275 and 320) is never seen.
def second_lowest(a):
    first = NO_PRICE
    second = NO_PRICE
    for i in range(len(a)):
        x = a[i]
        if x < first:
            second = first
            first = x
    if second == NO_PRICE:
        return -1
    return second


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    answer = second_lowest(a)
    sys.stdout.write(("NONE" if answer == -1 else str(answer)) + "\n")


main()
