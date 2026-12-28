import sys
import numpy as np


def run_with_copies(prompt, answer, most, k):
    whole = np.concatenate((prompt, answer)).tolist()
    m, end = len(prompt), len(whole)
    after = [{} for _ in range(most + 1)]

    def remember(lo, hi):
        for e in range(lo, hi):
            for n in range(1, min(most, e) + 1):
                after[n].setdefault(tuple(whole[e - n:e]), e)

    remember(1, m)
    calls = kept = drafted = 0
    while m < end:
        calls += 1
        draft = []
        for n in range(min(most, m), 0, -1):
            place = after[n].get(tuple(whole[m - n:m]))
            if place is not None:
                draft = whole[place:min(place + k, m)]
                break
        drafted += len(draft)
        good = 0
        while good < len(draft) and m + good < end and draft[good] == whole[m + good]:
            good += 1
        kept += good
        new = min(end, m + good + 1)
        remember(m, new)
        m = new
    return calls, kept, drafted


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
