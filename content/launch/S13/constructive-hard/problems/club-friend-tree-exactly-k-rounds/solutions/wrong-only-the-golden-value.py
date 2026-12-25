import sys


def friend_trees(ks):
    # Return one (n, edges) for each K.
    def members(x, y):
        # the sum of the quotients, or a large number if x and y share a factor
        total = 0
        while y:
            total += x // y
            x, y = y, x % y
        return total if x == 1 else 10**9

    trees = []
    for k in ks:
        middle = max(1, k * 618033988749894848 // 10**18)
        step = 0
        while True:
            y = middle + step
            break
        moves = []
        x = k
        while x > 1 and y > 0 and len(moves) < 109:
            if x - y >= y:
                moves.append(False)
                x -= y
            else:
                moves.append(True)
                x, y = y, x - y
        root, n, edges = 1, 1, []
        for new_root in reversed(moves):
            n += 1
            edges.append((root, n))  # viz: grow
            if new_root:
                root = n
        trees.append((n, edges))
    return trees


def main():
    ks = [int(x) for x in sys.stdin.read().split()][1:]
    for n, edges in friend_trees(ks):
        print(n)
        for u, v in edges:
            print(u, v)


main()
