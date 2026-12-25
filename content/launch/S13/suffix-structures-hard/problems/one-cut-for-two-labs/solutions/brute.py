import sys


def places(piece, w):
    return sum(piece.startswith(w, k) for k in range(len(piece)))


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]
    answer = 0
    for w in {s[i:j] for i in range(n) for j in range(i + 1, n + 1)}:
        for cut in range(1, n):
            here = places(s[:cut], w)
            if here and here == places(s[cut:], w):
                answer += 1
                break
    print(answer)


main()
