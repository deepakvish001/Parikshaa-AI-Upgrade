# Writes down every passing mark (33, 34, ..., 100) and checks whether m is one of them.
import sys

m = int(sys.stdin.read().split()[0])
passing = list(range(33, 101))
if m in passing:
    print("PASS")
else:
    print("FAIL")
