import sys


def short_label(s):
    out, i, n = [], 0, len(s)
    while i < n:
        j = i + 1
        while j < n and j - i < 9 and s[j].lower() == s[i].lower():
            j += 1  # viz: grow
        size = j - i
        out.append(s[i] * size if size < 3 else str(size) + s[i])  # viz: write
        i = j
    return "".join(out)


def main():
    print(short_label(sys.stdin.read().strip()))


main()
