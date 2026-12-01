import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    bal = [int(x) for x in data[1:1 + n]]
    order = list(range(n))   # viz: start
    # Sort the positions, not the balances. The key reads the balance of each position, and the
    # position itself breaks ties, so equal balances keep the smaller account number first.
    order.sort(key=lambda i: (bal[i], i))   # viz: sort
    for i in order:
        out.append(i + 1)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
