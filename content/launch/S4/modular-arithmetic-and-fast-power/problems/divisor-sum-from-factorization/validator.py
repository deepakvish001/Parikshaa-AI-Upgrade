import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


SMALL = (2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37)


def is_prime(n):
    # Miller-Rabin with the first 12 primes as bases is exact for every n below 3 * 10^24.
    if n < 2:
        return False
    for p in SMALL:
        if n % p == 0:
            return n == p
    d, s = n - 1, 0
    while d % 2 == 0:
        d //= 2
        s += 1
    for a in SMALL:
        x = pow(a, d, n)
        if x in (1, n - 1):
            continue
        for _ in range(s - 1):
            x = x * x % n
            if x == n - 1:
                break
        else:
            return False
    return True


INT = re.compile(r"(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
data = text.split()
if not data:
    fail("empty input")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
m = int(data[0])
if not 1 <= m <= 10000:
    fail(f"m = {m} is outside 1..10000")
if len(data) != 1 + 2 * m or len(lines) != 1 + m:
    fail(f"expected {1 + m} lines and {1 + 2 * m} numbers")
seen = set()
for i in range(m):
    parts = lines[1 + i].split()
    if len(parts) != 2:
        fail(f"line {i + 2} must have 2 numbers")
    p, e = int(parts[0]), int(parts[1])
    if not 2 <= p <= 10**18:
        fail(f"line {i + 2}: p = {p} is outside 2..10^18")
    if not 1 <= e <= 10**18:
        fail(f"line {i + 2}: e = {e} is outside 1..10^18")
    if p in seen:
        fail(f"line {i + 2}: the prime {p} repeats")
    seen.add(p)
    if not is_prime(p):
        fail(f"line {i + 2}: p = {p} is not prime")
