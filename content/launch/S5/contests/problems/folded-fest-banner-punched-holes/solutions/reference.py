import sys


def hole_positions(w, k, p, js):
    # Return the square of the j-th hole for every j in js.
    holes = sorted(p)
    m = len(holes)
    squares = []
    for j in js:
        piece, at = divmod(j - 1, m)
        if piece % 2 == 0:
            square = piece * w + holes[at]  # viz: straight
        else:
            square = piece * w + w + 1 - holes[m - 1 - at]  # viz: mirror
        squares.append(square)
    return squares


def main():
    data = list(map(int, sys.stdin.read().split()))
    w, k, m, q = data[:4]
    print("\n".join(map(str, hole_positions(w, k, data[4:4 + m], data[4 + m:]))))


main()
