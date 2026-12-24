import sys


def main():
    data = sys.stdin.read().split()
    score, a, b = [int(x) for x in data[:26]], data[26], data[27]
    worth = lambda t: sum(score[ord(c) - 97] for c in t)
    prev = [""] * (len(b) + 1)
    for x in a:
        cur = [""] * (len(b) + 1)
        for j, y in enumerate(b, 1):
            if x == y:
                cur[j] = prev[j - 1] + x
            else:
                cur[j] = max(prev[j], cur[j - 1], key=worth)
        prev = cur
    s = prev[-1]
    print(worth("".join(s[i] for i in range(len(s)) if i == 0 or s[i] != s[i - 1])))


main()
