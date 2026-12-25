import numpy as np


def room_numbers(first, last, step):
    return np.arange(first, last + step, step, dtype=np.int64)


def main():
    for _ in range(int(input())):
        first, last, step = map(int, input().split())
        rooms = room_numbers(first, last, step)
        if not isinstance(rooms, np.ndarray) or rooms.dtype != np.int64 or rooms.ndim != 1:
            print("not a 1-D int64 array")
            continue
        print(*([rooms.size] + rooms.tolist()))


main()
