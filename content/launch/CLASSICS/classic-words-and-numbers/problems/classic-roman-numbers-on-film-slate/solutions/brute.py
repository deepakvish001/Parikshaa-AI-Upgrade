import sys


def main():
    data = sys.stdin.read().split()
    ones = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"]
    tens = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"]
    hundreds = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"]
    thousands = ["", "M", "MM", "MMM"]
    roman_of = {}
    for n in range(1, 4000):
        roman_of[str(n)] = thousands[n // 1000] + hundreds[n // 100 % 10] + tens[n // 10 % 10] + ones[n % 10]
    value_of = {r: n for n, r in roman_of.items()}
    for token in data[1:]:
        print(roman_of[token] if token in roman_of else value_of[token])


main()
