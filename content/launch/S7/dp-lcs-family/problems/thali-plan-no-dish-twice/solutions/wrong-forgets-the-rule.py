import sys


def main():
    data = sys.stdin.read().split()
    score, a, b = [int(x) for x in data[:26]], data[26], data[27]
    prev = [0] * (len(b) + 1)
    for x in a:
        cur = [0] * (len(b) + 1)
        for j, y in enumerate(b, 1):
            cur[j] = max(prev[j], cur[j - 1], prev[j - 1] + score[ord(x) - 97] if x == y else 0)
        prev = cur
    print(prev[-1])


main()
