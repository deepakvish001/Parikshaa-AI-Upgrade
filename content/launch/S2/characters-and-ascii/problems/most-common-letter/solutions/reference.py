import sys


def letter_counts(s):
    # 26 boxes, one per letter. A capital is first turned into its small letter; other characters are skipped.
    cnt = [0] * 26
    for c in s:
        if "A" <= c <= "Z":
            c = chr(ord(c) - ord("A") + ord("a"))
        if "a" <= c <= "z":
            pos = ord(c) - ord("a")
            cnt[pos] += 1  # viz: count
    return cnt


def best_index(cnt):
    # The box with the biggest count; strict > keeps the earlier letter on a tie. -1 if every box is 0.
    best = -1
    best_count = 0
    for i in range(26):
        if cnt[i] > best_count:
            best = i
            best_count = cnt[i]  # viz: best
    return best


def main():
    s = sys.stdin.readline().rstrip("\r\n")
    cnt = letter_counts(s)
    b = best_index(cnt)
    if b == -1:
        sys.stdout.write("NONE\n")
    else:
        sys.stdout.write(f"{chr(ord('a') + b)} {cnt[b]}\n")


main()
