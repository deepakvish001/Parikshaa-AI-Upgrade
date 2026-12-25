import sys


def word_squares(words):
    # Return every letter square as a list of rows, in dictionary order.
    words = sorted(words)
    size = len(words[0])
    found = []
    rows = []

    def place(k):
        if k == size:
            found.append(rows[:])
            return
        begin = "".join(row[k] for row in rows)
        i = bisect_left(words, begin)
        while i < len(words) and words[i].startswith(begin):
            if words[i] not in rows:
                rows.append(words[i])
                place(k + 1)  # viz: put
                rows.pop()
            i += 1

    place(0)
    return found


def main():
    data = sys.stdin.read().split()
    squares = word_squares(data[2:])
    print(len(squares))
    for rows in squares:
        print(" ".join(rows))


from bisect import bisect_left
main()
