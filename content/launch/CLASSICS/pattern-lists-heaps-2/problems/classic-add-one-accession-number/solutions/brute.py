import sys


def main():
    data = sys.stdin.read().split()
    text = "".join(data[1:])
    rest = text.rstrip("9")
    zeros = "0" * (len(text) - len(rest))
    if rest == "":
        answer = "1" + zeros
    else:
        answer = rest[:-1] + str(int(rest[-1]) + 1) + zeros
    print(" ".join(answer))


main()
