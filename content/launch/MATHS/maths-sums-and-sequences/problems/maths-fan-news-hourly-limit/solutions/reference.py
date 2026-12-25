import sys


def hours_to_tell(n, s, k):
    # Return the fewest hours until at least n people know.
    known, hours = s, 0
    while known < n and known < k:
        known *= 2  # viz: double
        hours += 1
    if known < n:
        hours += (n - known + k - 1) // k
    return hours


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(hours_to_tell(*(int(x) for x in data[1 + 3 * i:4 + 3 * i])))


main()
