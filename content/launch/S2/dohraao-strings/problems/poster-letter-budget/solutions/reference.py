import sys


def count_letters(s):
    # 26 boxes, one per letter. Spaces are free, so they are skipped.
    cnt = [0] * 26
    for c in s:
        if c != " ":
            cnt[ord(c) - ord("a")] += 1
    return cnt


def extra_needed(have, poster):
    need = count_letters(poster)
    extra = 0
    for i in range(26):
        if need[i] > have[i]:
            letter = chr(ord("a") + i)
            extra += need[i] - have[i]  # viz: short
    return extra


def main():
    lines = sys.stdin.read().split("\n")
    stock = lines[0].strip()
    have = count_letters(stock)  # viz: stock
    t = int(lines[1])
    out = []
    for k in range(t):
        extra = extra_needed(have, lines[2 + k])
        line = "YES" if extra == 0 else "NO " + str(extra)
        out.append(line)  # viz: verdict
    sys.stdout.write("\n".join(out) + "\n")


main()
