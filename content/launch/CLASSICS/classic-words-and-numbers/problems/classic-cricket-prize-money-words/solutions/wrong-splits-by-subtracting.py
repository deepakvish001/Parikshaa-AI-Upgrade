import sys


ONES = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve",
        "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"]
TENS = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"]
SCALES = [(10**9, "Billion"), (10**6, "Million"), (10**3, "Thousand"), (1, "")]


def number_in_words(x):
    # Return the English words for 0 <= x <= 999999999999.
    if x == 0:
        return "Zero"
    words = []
    for value, name in SCALES:
        if value == 1000:
            left, times = x, 0
            while left >= 1000:
                left -= 1000
                times += 1
            group = times % 1000
        else:
            group = x // value % 1000
        if group:
            if group >= 100:
                words += [ONES[group // 100], "Hundred"]
            rest = group % 100
            if rest >= 20:
                words.append(TENS[rest // 10])
                rest %= 10
            if rest:
                words.append(ONES[rest])
            if name:
                words.append(name)
    return " ".join(words)


def main():
    data = sys.stdin.read().split()
    for t in data[1:]:
        print(number_in_words(int(t)))


main()
