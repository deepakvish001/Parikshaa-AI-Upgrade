import sys


def no(why):
    print(why)
    sys.exit(1)


k, a, b = map(int, open(sys.argv[1]).read().split())
total = 2 ** k
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != total:
    no(f"expected {total} cards, got {len(out)}")
if sorted(out) != list(range(total)):
    no("the line does not have every card exactly once")
if out[0] != a or out[-1] != b:
    no("the first or the last card is wrong")
# all 2^k - 1 changes at once would XOR to 0 for k >= 2, but a XOR b is not 0
best = 1 if k == 1 else total - 2
got = len({out[i] ^ out[i + 1] for i in range(total - 1)})
if got < best:
    no(f"{got} different changes, but {best} are possible")
if got > best:
    no("more different changes than the proven limit: the reference is wrong")
