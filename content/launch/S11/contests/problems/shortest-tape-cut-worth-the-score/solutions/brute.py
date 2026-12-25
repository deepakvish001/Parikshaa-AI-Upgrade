import sys


def main():
    data = sys.stdin.read().split()
    m, need = int(data[0]), int(data[1])
    words = [(data[2 + 2 * i], int(data[3 + 2 * i])) for i in range(m)]
    tape = data[2 + 2 * m]
    best = None
    for left in range(len(tape)):
        total = 0
        for right in range(left, len(tape)):
            piece = tape[left:right + 1]
            for word, value in words:
                if piece.endswith(word):
                    total += value
            if total >= need:
                if best is None or right - left + 1 < best[0]:
                    best = (right - left + 1, left + 1)
                break
    if best is None:
        print(-1)
    else:
        print(*best)


main()
