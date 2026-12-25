# Args: seed n. Aims by n: 100000 and 99998 slow ways; 25 and 40 numbers past 32 and 64 bits;
# 3000 deep recursion; 17 more hard days than six.
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

print(A[1])
