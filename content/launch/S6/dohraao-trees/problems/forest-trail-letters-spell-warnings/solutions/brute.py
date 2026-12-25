import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    at = 2
    up = [0, 0]
    letter = ["", ""]
    if n > 1:
        up += [int(x) for x in data[at:at + n - 1]]
        at += n - 1
        letter += list(data[at])
        at += 1
    total = 0
    for word in set(data[at:at + m]):
        for end in range(1, n + 1):
            hut, left = end, len(word)
            while left and hut > 1 and letter[hut] == word[left - 1]:
                hut = up[hut]
                left -= 1
            if not left:
                total += 1
    print(total)


main()
