import sys
import numpy as np


def shared_hits(prompts, B, C):
    pass


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        q, B, C = (int(x) for x in data[at:at + 3])
        at += 3
        prompts = []
        for _ in range(q):
            n = int(data[at])
            prompts.append(data[at + 1:at + 1 + n].copy())
            at += 1 + n
        hits, size = shared_hits(prompts, B, C)
        print(" ".join(str(int(x)) for x in hits))
        print(int(size))


main()
