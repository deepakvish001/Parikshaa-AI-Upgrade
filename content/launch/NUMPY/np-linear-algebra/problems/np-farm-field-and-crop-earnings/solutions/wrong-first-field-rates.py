import sys
import numpy as np


def earnings(bags, rate):
    by_field = bags @ rate[0]
    by_crop = bags.sum(axis=0) * rate[0]
    return by_field, by_crop


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(data[0]):
        f, c = data[at:at + 2].tolist()
        at += 2
        bags = data[at:at + f * c].reshape(f, c)
        at += f * c
        rate = data[at:at + f * c].reshape(f, c)
        at += f * c
        by_field, by_crop = earnings(bags, rate)
        print(*by_field.tolist())
        print(*by_crop.tolist())


main()
