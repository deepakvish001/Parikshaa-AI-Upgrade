import sys


def fewest_merges(runs):
    # Return the fewest merges of neighbours that make runs a palindrome.
    i = 0
    j = len(runs) - 1
    left = runs[i]
    right = runs[j]
    merges = 0
    while i < j:
        if left == right:  # viz: ends
            i += 1
            j -= 1
            left = runs[i]
            right = runs[j]
        elif runs[i] < runs[j]:
            i += 1
            left += runs[i]
            merges += 1
        else:
            j -= 1
            right += runs[j]
            merges += 1
    return merges


def main():
    data = sys.stdin.read().split()
    runs = [int(x) for x in data[1:]]
    print(fewest_merges(runs))


main()
