import sys


def main():
    words = sys.stdin.read().split()[1:]
    total = 0
    for i in range(len(words)):
        for j in range(i + 1, len(words)):
            t = words[i] + words[j]
            h = len(t) // 2
            if len(t) % 2 == 0 and t[:h] == t[h:]:
                total += 1
    print(total)


main()
