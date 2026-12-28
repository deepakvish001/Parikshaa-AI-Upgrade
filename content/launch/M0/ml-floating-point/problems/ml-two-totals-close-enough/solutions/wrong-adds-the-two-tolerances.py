import sys
import numpy as np


def close_enough(a, b, rtol, atol):
    same = a == b
    finite = np.isfinite(a) & np.isfinite(b)
    with np.errstate(invalid="ignore"):
        allowed = np.maximum(atol, rtol * np.maximum(np.abs(a), np.abs(b)))
        near = np.abs(a - b) <= allowed
    return np.isclose(a, b, rtol=rtol, atol=atol)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, rtol, atol = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        a = np.array(data[at:at + n], dtype=np.float64)
        at += n
        b = np.array(data[at:at + n], dtype=np.float64)
        at += n
        answer = np.asarray(close_enough(a, b, rtol, atol))
        print(" ".join("1" if v else "0" for v in answer))


main()
