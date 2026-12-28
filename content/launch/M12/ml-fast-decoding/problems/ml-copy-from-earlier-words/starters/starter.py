import sys
import numpy as np


def run_with_copies(prompt, answer, most, k):
    return 0, 0, 0


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        p, g, most, k = (int(x) for x in data[at:at + 4])
        at += 4
        prompt = data[at:at + p]
        at += p
        answer = data[at:at + g]
        at += g
        calls, kept, drafted = run_with_copies(prompt, answer, most, k)
        print(int(calls), int(kept), int(drafted))


main()
