import sys


def bill_amount(weight, rate):
    # Return weight * rate cut to two decimals, as text.
    a_whole, _, a_part = weight.partition(".")
    b_whole, _, b_part = rate.partition(".")
    a = a_whole + a_part
    b = b_whole + b_part
    decimals = len(a_part) + len(b_part)
    cell = [0] * (len(a) + len(b))
    second = [int(ch) for ch in b]
    for i in range(len(a)):
        digit = int(a[i])
        for j in range(len(b)):
            cell[i + j + 1] += digit * second[j]  # viz: times
    for place in range(len(cell) - 1, 0, -1):
        cell[place - 1] += cell[place] // 10
        cell[place] %= 10
    text = "".join(map(str, cell))
    if decimals < 2:
        text += "0" * (2 - decimals)
    else:
        cut = decimals - 2
        if cut:
            text = str((int(text) + 5 * 10 ** (cut - 1)) // 10 ** cut)
    text = text.lstrip("0").rjust(3, "0")
    return text[:-2] + "." + text[-2:]


def main():
    weight, rate = sys.stdin.read().split()
    print(bill_amount(weight, rate))


main()
