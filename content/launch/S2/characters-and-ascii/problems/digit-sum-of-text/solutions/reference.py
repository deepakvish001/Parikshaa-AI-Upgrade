import sys


def digit_sum(s):
    # The digit character c is worth c - '0', not its code.
    total = 0
    for c in s:
        if "0" <= c <= "9":
            d = ord(c) - ord("0")
            total += d  # viz: digit
    return total


def letter_count(s):
    count = 0
    for c in s:
        if "a" <= c <= "z" or "A" <= c <= "Z":
            count += 1  # viz: letter
    return count


def main():
    s = sys.stdin.readline().strip()
    sys.stdout.write(str(digit_sum(s)) + " " + str(letter_count(s)) + "\n")


main()
