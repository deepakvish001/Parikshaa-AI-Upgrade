import sys


def main():
    words = sys.stdin.read().split()
    for i in range(int(words[0])):
        width = int(words[1 + 2 * i])
        code = words[2 + 2 * i]
        label = code[:width]
        print(f"[{label}] {len(code) - len(label)} {len(label) + 1}")


main()
