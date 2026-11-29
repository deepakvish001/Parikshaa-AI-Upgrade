import sys


# Wrong: adds the code of the digit character (48 for '0', 57 for '9') instead of c - '0'.
def digit_sum(s):
    total = 0
    for c in s:
        if "0" <= c <= "9":
            total += ord(c)
    return total


def letter_count(s):
    return sum(1 for c in s if c.isalpha())


s = sys.stdin.readline().strip()
print(digit_sum(s), letter_count(s))
