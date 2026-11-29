import sys


def reset_negatives(a):
    # Wrong: uses <= 0, so a balance that is already 0 is "reset" and counted too.
    # The list comes out right, but the count is too big whenever a balance is 0.
    count = 0
    for i in range(len(a)):
        if a[i] <= 0:
            a[i] = 0
            count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    count = reset_negatives(a)
    sys.stdout.write(str(count) + "\n" + " ".join(map(str, a)) + "\n")


main()
