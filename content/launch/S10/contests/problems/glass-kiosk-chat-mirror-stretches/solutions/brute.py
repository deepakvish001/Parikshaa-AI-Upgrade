import sys


def main():
    s = sys.stdin.read().split()[0]
    flip = {"i": "i", "l": "l", "o": "o", "v": "v", "w": "w", "x": "x", "b": "d", "d": "b", "p": "q", "q": "p"}
    total = 0
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            part = s[i:j]
            seen = "".join(flip.get(ch, "#") for ch in reversed(part))
            if seen == part:
                total += 1
    print(total)


main()
