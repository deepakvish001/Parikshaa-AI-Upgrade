import sys


def main():
    data = sys.stdin.read().split()
    n, k, p = int(data[0]), int(data[1]), data[2]
    letters = "abcdefghijklmnopqrstuvwxyz"[:k]
    m = len(p)
    total = 0
    for code in range(k ** n):
        ticket = []
        for _ in range(n):
            ticket.append(letters[code % k])
            code //= k
        word = "".join(ticket)
        places = 0
        for i in range(n - m + 1):
            if word[i:i + m] == p:
                places += 1
        total += places * places
    print(total % 1000000007)


main()
