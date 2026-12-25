import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    winner = data[2:2 + n]
    answers = []
    for i in range(q):
        t, l, k = data[2 + n + 3 * i:5 + n + 3 * i]
        result = -1
        seen = 0
        for match in range(l, n + 1):
            if winner[match - 1] == t:
                seen += 1
                if seen == k:
                    result = match
                    break
        answers.append(result)
    print(*answers)


main()
