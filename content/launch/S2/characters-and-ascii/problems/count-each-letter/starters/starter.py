import sys


def count_letters(s):
    # Return a list of 26 counts: box 0 for 'a', box 1 for 'b', ..., box 25 for 'z'.
    cnt = [0] * 26
    # TODO: your code here
    return cnt


def main():
    s = sys.stdin.readline().strip()
    cnt = count_letters(s)
    out = []
    for i in range(26):
        if cnt[i] > 0:
            out.append(chr(ord("a") + i) + " " + str(cnt[i]))
    sys.stdout.write("\n".join(out) + "\n")


main()
