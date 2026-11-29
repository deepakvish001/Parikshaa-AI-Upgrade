import sys


def max_and_its_count(a):
    # Start from box 0: it is the best so far and has been seen once.
    # A new best starts its count again at 1; an equal value adds 1.
    best = a[0]
    count = 1
    for i in range(1, len(a)):
        if a[i] > best:
            best = a[i]
            count = 1  # viz: new-max
        elif a[i] == best:
            count += 1  # viz: same-max
    return best, count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, count = max_and_its_count(a)
    sys.stdout.write(str(best) + " " + str(count) + "\n")


main()
