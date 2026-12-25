import sys


SMALL = "One Two Three Four Five Six Seven Eight Nine Ten Eleven Twelve Thirteen Fourteen Fifteen Sixteen Seventeen Eighteen Nineteen".split()
TEN = "Twenty Thirty Forty Fifty Sixty Seventy Eighty Ninety".split()


def say(x):
    if x == 0:
        return []
    if x < 20:
        return [SMALL[x - 1]]
    if x < 100:
        return [TEN[x // 10 - 2]] + say(x % 10)
    for value, name in ((10**9, "Billion"), (10**6, "Million"), (1000, "Thousand"), (100, "Hundred")):
        if x >= value:
            return say(x // value) + [name] + say(x % value)


def main():
    data = sys.stdin.read().split()
    for t in data[1:]:
        print(" ".join(say(int(t))) or "Zero")


main()
