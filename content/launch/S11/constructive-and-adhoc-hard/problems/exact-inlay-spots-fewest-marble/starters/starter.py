def best_block(rows, cols, a, b, k):
    costs = []
    for height in range(a, rows + 1):
        q, r = divmod(k, height - a + 1)
        fits = q + b - 1 + (r > 0) <= cols
        costs.append(height * (q + b - 1) + (r + a - 1 if r else 0) if fits else rows * cols + 1)  # viz: try
    height = a + costs.index(min(costs))
    q, r = divmod(k, height - a + 1)
    return height, q + b - 1, r + a - 1 if r else 0


def lay_marble(n, m, a, b, k):
    # Return n strings of length m ('#' marble, '.' plain), or [] if k places are impossible.
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
