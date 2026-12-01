import sys


def next_token(x, c, m):
    # Python integers never overflow; in C, C++ and Java x * x needs 64 bits (up to about 10^18).
    return (x * x + c) % m


def repeat_info(x0, c, m):
    # Floyd on the sequence x0, f(x0), f(f(x0)), ... with f(x) = (x * x + c) mod m.
    slow = next_token(x0, c, m)
    fast = next_token(next_token(x0, c, m), c, m)  # viz: move
    while slow != fast:
        slow = next_token(slow, c, m)
        fast = next_token(next_token(fast, c, m), c, m)  # viz: move
    # mu: the number of tokens before the loop. Restart slow at x0, move both one press at a time.
    mu = 0
    slow = x0
    while slow != fast:
        slow = next_token(slow, c, m)
        fast = next_token(fast, c, m)
        mu += 1  # viz: walk
    # lam: walk once round the loop from its first token.
    lam = 1
    cur = next_token(slow, c, m)
    while cur != slow:
        cur = next_token(cur, c, m)
        lam += 1  # viz: lap
    # The first press that shows an old token is press mu + lam.
    return mu + lam, lam


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        m, c, x0 = int(data[1 + 3 * q]), int(data[2 + 3 * q]), int(data[3 + 3 * q])
        presses, lam = repeat_info(x0, c, m)
        out.append(f"{presses} {lam}")
    sys.stdout.write("\n".join(out) + "\n")


main()
