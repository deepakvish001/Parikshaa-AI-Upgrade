import sys


def main():
    lines = sys.stdin.read().split("\n")
    for text in lines[1:1 + int(lines[0])]:
        parts = text.split(" ")
        fixed = [p[:1].upper() + p[1:].lower() for p in parts]
        words = sum(1 for p in parts if p)
        print(f"{words} [{' '.join(fixed)}]")


main()
