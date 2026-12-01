import sys


def count_letters(word):
    # Return a list of 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
    cnt = [0] * 26
    # TODO: your code here
    return cnt


def main():
    word = sys.stdin.readline().strip()
    cnt = count_letters(word)
    out = []
    for k in range(26):
        if cnt[k] > 0:
            out.append(chr(ord("a") + k) + " " + str(cnt[k]))
    sys.stdout.write("\n".join(out) + "\n")


main()
