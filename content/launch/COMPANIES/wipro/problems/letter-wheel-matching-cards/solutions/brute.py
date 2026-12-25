import sys


def main():
    words = sys.stdin.read().split()[1:]
    pairs = 0
    for j in range(len(words)):
        target = sorted(words[j])
        for i in range(j):
            for turn in range(26):
                if sorted(chr((ord(c) - 97 + turn) % 26 + 97) for c in words[i]) == target:
                    pairs += 1
                    break
    print(pairs)


main()
