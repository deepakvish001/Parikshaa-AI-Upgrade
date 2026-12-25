import sys
from bisect import bisect_right, bisect_left


def hidden_words(banner, words):
    # Return a string with 'Y' or 'N' for each word.
    where = {}
    for i, ch in enumerate(banner):
        where.setdefault(ch, []).append(i)
    answer = []
    for word in words:
        last, found = -1, "Y"
        for ch in word:
            spots = where.get(ch, [])
            j = bisect_left(spots, last)  # viz: jump
            if j == len(spots):
                found = "N"
                break
            last = spots[j]
        answer.append(found)
    return "".join(answer)


def main():
    data = sys.stdin.read().split()
    print(hidden_words(data[0], data[2:]))


main()
