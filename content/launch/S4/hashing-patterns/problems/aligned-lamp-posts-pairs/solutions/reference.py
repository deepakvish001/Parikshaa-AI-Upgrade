import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    xs = data[1:2 * n + 1:2]
    ys = data[2:2 * n + 2:2]
    # Count then add: post j pairs with every earlier post on its x line and on its y line.
    # An earlier post at the very same spot is on both lines, so it was added twice: take it
    # out twice, because 2 entries for 1 spot are the same post, not a pair.
    cx = {}
    cy = {}
    cxy = {}
    pairs = 0
    for j in range(n):
        x = int(xs[j])
        y = int(ys[j])
        onx = cx.get(x, 0)
        ony = cy.get(y, 0)
        same = cxy.get((x, y), 0)
        pairs += onx + ony - 2 * same  # viz: pairs
        cx[x] = onx + 1
        cy[y] = ony + 1
        cxy[(x, y)] = same + 1  # viz: store
    sys.stdout.write(f"{pairs}\n")


main()
