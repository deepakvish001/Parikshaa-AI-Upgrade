import sys


def count_balanced_blocks(lo, hi, c):
    # Count the blocks whose number of equal pairs is between lo and hi.
    def at_most(limit):
        if limit < 0:
            return 0
        count = [0] * (10**5 + 1)
        left = score = total = 0
        for right, x in enumerate(c):
            score += count[x]
            count[x] += 1
            while score > limit:
                count[c[left]] -= 1
                score -= count[c[left]]
                left += 1
            total += right - left + 1  # viz: card
        return total

    return at_most(hi) - at_most(lo - 1)


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_balanced_blocks(data[1], data[2], data[3:]))


main()
