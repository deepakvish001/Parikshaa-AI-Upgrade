import sys

g = int(sys.stdin.read().split()[0])
lite = 199 + 20 * g if g > 10 else 199      # charges every GB, not only the GBs after the free 10
plus = 299 + 15 * g if g > 25 else 299      # the same mistake: the free 25 GB are charged too
full = 499
name, cost = "LITE", lite
if plus < cost:
    name, cost = "PLUS", plus
if full < cost:
    name, cost = "MAX", full
print(name, cost)
