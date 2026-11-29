import sys


def count_letters(s):
    # 26 boxes: box 0 for 'a', box 25 for 'z'. The letter itself tells the box.
    cnt = [0] * 26
    for c in s:
        idx = ord(c) - ord("a")
        cnt[idx] += 1  # viz: count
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
