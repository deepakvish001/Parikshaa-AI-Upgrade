import sys


def letter_counts(s):
    # Return 26 counts: box i counts the letter 'a' + i, small or capital. Skip everything that is not a letter.
    cnt = [0] * 26
    # TODO: your code here
    return cnt


def best_index(cnt):
    # Return the box with the biggest count (the earlier box on a tie), or -1 if every box is 0.
    # TODO: your code here
    return -1


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    cnt = letter_counts(s)
    b = best_index(cnt)
    if b == -1:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(f"{chr(ord('a') + b)} {cnt[b]}\n")


main()
