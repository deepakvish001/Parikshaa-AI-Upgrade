import sys


def reset_negatives(a):
    # a is the caller's list. Only a balance below 0 changes; 0 itself is not negative.
    count = 0
    for i in range(len(a)):
        if a[i] < 0:
            a[i] = 0
            count += 1  # viz: reset
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    count = reset_negatives(a)
    sys.stdout.write(str(count) + "\n" + " ".join(map(str, a)) + "\n")


main()
