import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

beats = ['dha','dhin','na','tin','ta','ge','ke','tun','tirakita','dhage','trak','kat']
if len(A) > 1:
    size = 8
    print(''.join(rng.choice('abdghikntu') for _ in range(size)), ''.join(rng.choice('abdghikntu') for _ in range(size)))
else:
    print(rng.choice(beats), rng.choice(beats))
