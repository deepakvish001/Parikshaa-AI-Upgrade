import sys
from itertools import product


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    words = data[2:]
    letters = sorted(set("".join(words)))
    answer = 0
    for row in product(letters, repeat=n):
        text = "".join(row)
        cuts = [1] + [0] * n
        for end in range(1, n + 1):
            for w in words:
                if len(w) <= end and text[end - len(w):end] == w:
                    cuts[end] += cuts[end - len(w)]
        if cuts[n]:
            answer += cuts[n] - 1
    print(answer % 1000000007)


main()
