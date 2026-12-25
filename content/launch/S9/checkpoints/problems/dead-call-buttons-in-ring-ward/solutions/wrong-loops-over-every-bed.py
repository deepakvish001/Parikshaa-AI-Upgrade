import sys


def find_dead(n, low, ask):
    # low is the number L. ask(i) is true if the button of bed i is dead. Return (first, last).
    spots = []
    for number in range(1, n + 1):
        if (number - 1) % low == 0:
            spots.append(number)
    seen = []
    for bed in spots:
        seen.append(ask(bed))  # viz: probe
    first = last = 0
    for j in range(len(spots)):
        before, bed = spots[j - 1], spots[j]
        if seen[j] and not seen[j - 1]:
            lo, hi = 0, (bed - before) % n
            while hi - lo > 1:
                mid = (lo + hi) // 2
                if ask((before - 1 + mid) % n + 1):
                    hi = mid
                else:
                    lo = mid
            first = (before - 1 + hi) % n + 1
        elif seen[j - 1] and not seen[j]:
            lo, hi = 0, (bed - before) % n
            while hi - lo > 1:
                mid = (lo + hi) // 2
                if ask((before - 1 + mid) % n + 1):
                    lo = mid
                else:
                    hi = mid
            last = (before - 1 + lo) % n + 1
    return first, last


def main():
    n, low, s, length = map(int, sys.stdin.read().split())
    limit = (n + low - 1) // low + 2 * (low - 1).bit_length()
    used = [0]

    def ask(bed):
        used[0] += 1
        if used[0] > limit:
            print("Too many questions")
            sys.exit(0)
        return (bed - s) % n < length

    print(*find_dead(n, low, ask))


main()
