import sys


def count_letters(word):
    # 26 boxes: box 0 is 'a', box 25 is 'z'. A letter's box is its code minus the code of 'a'.
    cnt = [0] * 26
    for i in range(len(word)):
        ch = word[i]
        k = ord(ch) - ord("a")
        cnt[k] += 1  # viz: add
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
