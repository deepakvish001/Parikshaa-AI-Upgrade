import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    seats = data[2:2 + n]
    out = []
    at = 2 + n
    for _ in range(q):
        op, a, b = data[at], int(data[at + 1]), int(data[at + 2])
        at += 3
        draft = []
        for i in range(1, n + 1):
            j = b if i == a else a if i == b else i
            draft.append(seats[j - 1])
        if op == "keep":
            seats = draft
        else:
            out.append(" ".join(draft))
        out.append(" ".join(seats))
    print("\n".join(out))


main()
