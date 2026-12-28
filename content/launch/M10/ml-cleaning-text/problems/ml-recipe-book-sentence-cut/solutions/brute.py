import sys


def main():
    lines = sys.stdin.read().split("\n")
    small, big, digit = "abcdefghijklmnopqrstuvwxyz", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "0123456789"
    marks = [".", "?", "!", chr(0x964)]
    for case in range(int(lines[0])):
        short = lines[1 + 2 * case].split()[1:]
        s = " " + lines[2 + 2 * case].replace("\\u0964", chr(0x964)) + " "
        answer, words, good, letters = [], 0, False, ""
        for i in range(1, len(s)):
            c = s[i]
            closes = False
            if c in marks:
                alone = s[i - 1] not in marks and s[i + 1] not in marks
                closes = True
                if alone and c == ".":
                    if s[i - 1] in digit and s[i + 1] in digit:
                        closes = False
                    for form in short:
                        if form == letters:
                            closes = False
            if c in " ,;:()" or closes or i == len(s) - 1:
                if good:
                    words += 1
                good = False
            if c in small or c in big or c in digit:
                good = True
            if c in small:
                letters += c
            elif c in big:
                letters += small[big.index(c)]
            else:
                letters = ""
            if (closes or i == len(s) - 1) and words:
                answer.append(words)
                words = 0
        print(len(answer), *answer)


main()
