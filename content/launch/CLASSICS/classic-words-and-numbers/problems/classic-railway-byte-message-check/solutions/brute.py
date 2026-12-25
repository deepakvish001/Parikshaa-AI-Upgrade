import sys


def main():
    import re
    data = sys.stdin.read().split()
    bits = [format(int(x), "08b") for x in data[1:]]
    shape = re.compile(r"0[01]{7}|110[01]{5}10[01]{6}|1110[01]{4}(?:10[01]{6}){2}|11110[01]{3}(?:10[01]{6}){3}")
    text = "".join(bits)
    at, total = 0, 0
    while at < len(text):
        found = shape.match(text, at)
        if not found:
            print(-1)
            return
        at = found.end()
        total += 1
    print(total)


main()
