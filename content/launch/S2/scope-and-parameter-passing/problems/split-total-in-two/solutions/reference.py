import sys


def best_split(a):
    # Returns two answers: the best k and its difference.
    total = 0
    for x in a:
        total += x
    left = 0
    best_k = 1
    best_diff = 0
    for k in range(1, len(a)):
        left += a[k - 1]  # Raghav's shops are a[0..k-1]
        right = total - left
        gap = abs(left - right)  # viz: try
        if k == 1 or gap < best_diff:  # strict <: on a tie the smaller k stays
            best_k = k
            best_diff = gap  # viz: better
    return best_k, best_diff


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best_k, best_diff = best_split(a)
    sys.stdout.write(str(best_k) + " " + str(best_diff) + "\n")


main()
