import sys


def solve(amounts, questions):
    # TODO: return 1 line for every question: a total like "-0.05", or a count.
    # Each amount is text such as b"12.5" or b"-0.50": turn it into whole paise, never a float.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    amounts = data[2:2 + n]
    questions = []
    p = 2 + n
    for _ in range(q):
        if data[p] == b"1":
            questions.append((1, int(data[p + 1]), int(data[p + 2])))
            p += 3
        else:
            questions.append((2, data[p + 1]))
            p += 2
    sys.stdout.write("\n".join(solve(amounts, questions)) + "\n")


main()
