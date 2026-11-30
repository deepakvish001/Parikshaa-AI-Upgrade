import sys


def count_changes(w):
    # Return the smallest number of single-letter changes that make w a palindrome.
    # TODO: your code here
    return 0


def fix_word(w):
    # Return the smallest palindrome in dictionary order that you can get from w
    # with exactly count_changes(w) changes.
    # TODO: your code here
    return ""


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k]
        out.append(str(count_changes(w)) + " " + fix_word(w))
    sys.stdout.write("\n".join(out) + "\n")


main()
