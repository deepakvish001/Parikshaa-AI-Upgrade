import sys


def reverse_words(line):
    # Return the words of line in reverse order, one space between them.
    words = []
    end = len(line)
    while end > 0:
        while end > 0 and line[end - 1] == " ":
            end -= 1
        start = end
        while start > 0 and line[start - 1] != " ":
            start -= 1
        if start < end:
            words.append(line[start:end])  # viz: take
        end = start
    return " ".join(line.strip().split(" ")[::-1])


def main():
    line = sys.stdin.readline().rstrip("\r\n")
    print(reverse_words(line))


main()
