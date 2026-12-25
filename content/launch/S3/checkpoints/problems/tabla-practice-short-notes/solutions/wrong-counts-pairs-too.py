import sys


def write_short(s):
    # Return the shortened string.
    parts = []
    i = 0
    while i < len(s):
        j = i
        while j < len(s) and s[j] == s[i]:
            j += 1
        length = j - i
        parts.append(s[i] + str(length) if length >= 2 else s[i] * length)  # viz: block
        i = j
    return "".join(parts)


def main():
    s = sys.stdin.read().split()[0]
    print(write_short(s))


main()
