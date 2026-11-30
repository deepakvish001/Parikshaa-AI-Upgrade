import sys


def is_alnum(ch):
    # A letter of either case or a digit counts; spaces and punctuation do not.
    return "a" <= ch <= "z" or "A" <= ch <= "Z" or "0" <= ch <= "9"


def to_lower(ch):
    # A capital moves down by the same gap as 'A' to 'a'; anything else stays.
    if "A" <= ch <= "Z":
        return chr(ord(ch) - ord("A") + ord("a"))
    return ch


def is_clean_palindrome(line):
    # Two pointers: i from the left, j from the right. A side that stands on a character
    # we ignore moves on alone. When both stand on letters or digits, compare them as small
    # letters; a mismatch means NO, a match moves both inwards. No cleaned copy is built.
    i = 0
    j = len(line) - 1
    while i < j:
        if not is_alnum(line[i]):
            i += 1
        elif not is_alnum(line[j]):
            j -= 1
        else:
            a = to_lower(line[i])
            b = to_lower(line[j])
            if a != b:  # viz: compare
                return False
            i += 1
            j -= 1
    return True


def main():
    lines = sys.stdin.read().split("\n")
    t = int(lines[0])
    out = []
    for k in range(t):
        line = lines[1 + k].rstrip("\r")
        answer = "YES" if is_clean_palindrome(line) else "NO"
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
