import sys


def count_words(words, puzzles):
    # Return a list: for each puzzle, the number of words that fit it.
    count = {}
    for word in words:
        if len(word) > 7:
            continue
        mask = 0
        for c in word:
            mask |= 1 << (ord(c) - 97)
        count[mask] = count.get(mask, 0) + 1  # viz: make
    answer = []
    for puzzle in puzzles:
        first = 1 << (ord(puzzle[0]) - 97)
        others = 0
        for c in puzzle[1:]:
            others |= 1 << (ord(c) - 97)
        fit = 0
        sub = others
        while True:
            fit += count.get(sub | first, 0)
            if sub == 0:
                break
            sub = (sub - 1) & others
        answer.append(fit)  # viz: ask
    return answer


def main():
    data = sys.stdin.read().split()
    w = int(data[0])
    print(*count_words(data[2 : 2 + w], data[2 + w :]))


main()
