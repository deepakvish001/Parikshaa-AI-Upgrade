import sys


def main():
    digits = sys.stdin.read().split()[0]
    groups = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl", "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    total = 1
    for d in digits:
        total *= len(groups[d])
    for number in range(total):
        word = ""
        for d in reversed(digits):
            size = len(groups[d])
            word = groups[d][number % size] + word
            number //= size
        print(word)


main()
