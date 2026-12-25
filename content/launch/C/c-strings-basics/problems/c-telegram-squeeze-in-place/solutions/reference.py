import re
import sys


def main():
    lines = sys.stdin.read().split("\n")
    for text in lines[1:1 + int(lines[0])]:
        out = " ".join(w for w in text.split(" ") if w)
        out = re.sub(r" (?=[.,?])", "", out)
        print(f"{len(out)} [{out}]")


main()
