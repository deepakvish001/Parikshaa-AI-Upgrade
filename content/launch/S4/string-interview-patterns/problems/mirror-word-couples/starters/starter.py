import sys


def main():
    lines = sys.stdin.read().split("\n")
    n = int(lines[0])
    # 1 word per line; a blank line is the empty word (so read lines, not tokens)
    words = [(lines[i] if i < len(lines) else "").strip("\r") for i in range(1, n + 1)]
    total = 0
    # TODO: count the ordered pairs (i, j), i != j, for which words[i] + words[j] reads the same backwards
    print(total)


main()
