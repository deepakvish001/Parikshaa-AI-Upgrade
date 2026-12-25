import sys


def main():
    line = sys.stdin.readline().rstrip("\n")
    answer, word = "", ""
    for ch in line + " ":
        if ch != " ":
            word += ch
        elif word:
            answer = word + " " + answer if answer else word
            word = ""
    print(answer)


main()
