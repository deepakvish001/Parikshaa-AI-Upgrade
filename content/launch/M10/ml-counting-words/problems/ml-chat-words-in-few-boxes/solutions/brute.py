import sys


def number(word):
    total = 3000000019
    for letter in word:
        total = total * 15485863 + ord(letter)
    return total % 4294967296


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        n, size = map(int, rows[at].split())
        at += 1
        seen = []
        for _ in range(n):
            chat = rows[at].split()[1:]
            at += 1
            row = [0] * size
            for word in chat:
                h = number(word)
                row[h % size] += 1 if h < 2147483648 else -1
                if word not in seen:
                    seen.append(word)
            print(*row)
        clashes = 0
        for i in range(len(seen)):
            for j in range(i):
                if number(seen[i]) % size == number(seen[j]) % size:
                    clashes += 1
        print(clashes)


main()
