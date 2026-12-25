import numpy as np


def mess_card(days, rate, leave):
    card = np.full(days, rate, dtype=np.int64)
    np.subtract.at(card, leave - 1, rate)
    return card


def main():
    data = iter(map(int, open(0).read().split()))
    for _ in range(next(data)):
        days, rate, k = next(data), next(data), next(data)
        leave = np.array([next(data) for _ in range(k)], dtype=np.int64)
        card = mess_card(days, rate, leave)
        if not isinstance(card, np.ndarray) or card.dtype != np.int64 or card.shape != (days,):
            print("not an int64 array of length days")
            continue
        print(*card.tolist())
        print(int(card.sum()))


main()
