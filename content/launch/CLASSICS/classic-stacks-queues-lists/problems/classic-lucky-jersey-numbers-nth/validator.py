import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


n, k = ints(2, 1, 10**5)
need(k <= 100, "k too large")
primes = ints(k, 2, 999)
need(primes == sorted(set(primes)), "primes must be increasing")
need(all(all(p % d for d in range(2, int(p**0.5) + 1)) for p in primes), "every number must be prime")
import heapq
lucky = [1]
heap = [(p, p, 0) for p in primes]
heapq.heapify(heap)
while len(lucky) < n:
    value, p, i = heapq.heappop(heap)
    need(value < 2**31, "the answer must be below 2^31")
    if value != lucky[-1]:
        lucky.append(value)
    heapq.heappush(heap, (p * lucky[i + 1], p, i + 1))

need(AT == len(DATA), "extra lines at the end")
