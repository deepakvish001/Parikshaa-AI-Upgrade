import sys

# good[i] is True when letter 'A' + i looks the same in a mirror.
good = [False] * 26
for c in "AHIMOTUVWXY":
    good[ord(c) - ord("A")] = True


def is_palindrome(w):
    i, j = 0, len(w) - 1
    while i < j:
        if w[i] != w[j]:
            return False
        i += 1
        j -= 1
    return True


def all_mirror_letters(w):
    for c in w:
        if not good[ord(c) - ord("A")]:
            return False
    return True


def verdict(w):
    if not is_palindrome(w):
        return "NO"
    if all_mirror_letters(w):
        return "MIRROR"
    return "PALINDROME"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(1, t + 1):
        w = data[k]
        answer = verdict(w)
        out.append(answer)  # viz: tag
    sys.stdout.write("\n".join(out) + "\n")


main()
