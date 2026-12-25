import sys


def main():
    s = sys.stdin.readline().strip()
    n = len(s)
    total = 0
    for k in range(1, n // 3 + 1):
        seen = {}
        for i in range(n - k + 1):
            word = s[i:i + k]
            have = seen.get(word)
            if have is None:
                seen[word] = (1, i + k)
            elif have[0] < 3 and i >= have[1]:
                seen[word] = (have[0] + 1, i + k)
                if have[0] == 2:
                    total += 1
    print(total)


main()
