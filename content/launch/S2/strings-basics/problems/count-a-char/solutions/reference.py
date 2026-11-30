import sys


def count_char(text, c):
    # Walk every index of the text. Capital and small letters are different characters.
    count = 0
    for i in range(len(text)):
        if text[i] == c:
            count += 1  # viz: hit
    return count


def main():
    lines = sys.stdin.read().split("\n")
    text = lines[0]
    c = lines[1].strip()
    out = []
    answer = count_char(text, c)
    out.append(str(answer))  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
