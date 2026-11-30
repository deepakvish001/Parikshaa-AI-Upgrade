import sys


def longest_same_run(a):
    # cur is the length of the block that ends at box i. A box equal to the one before
    # makes the block longer; any other box starts a new block of length 1.
    # Comparing at every step means the last block is checked too, and strict > keeps the first block on a tie.
    best_len = 1
    best_val = a[0]
    cur = 1
    for i in range(1, len(a)):
        if a[i] == a[i - 1]:
            cur += 1
        else:
            cur = 1
        if cur > best_len:  # viz: step
            best_len = cur
            best_val = a[i]  # viz: record
    return best_len, best_val


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    length, value = longest_same_run(a)
    sys.stdout.write(str(length) + " " + str(value) + "\n")


main()
