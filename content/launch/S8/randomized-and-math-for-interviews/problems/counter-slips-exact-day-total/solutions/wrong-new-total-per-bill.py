import sys


def day_total(amounts):
    # Each amount is text like "48.75". Return the total in the same form.
    total = []
    for amount in amounts:
        digits = amount.replace(".", "")[::-1]
        longer = max(len(total), len(digits))
        fresh = []
        extra = 0
        for place in range(longer):
            value = extra
            if place < len(total):
                value += total[place]
            if place < len(digits):
                value += int(digits[place])
            fresh.append(value % 10)
            extra = value // 10
        if extra:
            fresh.append(extra)
        total = fresh
    width = len(total)
    column = total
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
