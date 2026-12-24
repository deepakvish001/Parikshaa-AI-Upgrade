import sys


def day_total(amounts):
    # Each amount is text like "48.75". Return the total in the same form.
    width = max(len(a) for a in amounts) - 1
    column = [0] * width
    for amount in amounts:
        digits = amount.replace(".", "")[::-1]
        for place, ch in enumerate(digits):
            column[place] += int(ch)
    made = []
    carry = 0
    place = 0
    while place < width or carry:
        value = carry + (column[place] if place < width else 0)
        made.append(str(value % 10))
        carry = value // 10  # viz: column
        place += 1
    while len(made) > 3 and made[-1] == "0":
        made.pop()
    text = "".join(reversed(made))
    return text[:-2] + "." + text[-2:]


def main():
    data = sys.stdin.read().split()
    print(day_total(data[1:]))


main()
