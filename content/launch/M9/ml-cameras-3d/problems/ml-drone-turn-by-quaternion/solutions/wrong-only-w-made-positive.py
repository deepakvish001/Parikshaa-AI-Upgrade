import sys
import numpy as np


def to_matrix(q):
    w, x, y, z = q / np.linalg.norm(q)
    return np.array([
        [1 - 2 * (y * y + z * z), 2 * (x * y - w * z), 2 * (x * z + w * y)],
        [2 * (x * y + w * z), 1 - 2 * (x * x + z * z), 2 * (y * z - w * x)],
        [2 * (x * z - w * y), 2 * (y * z + w * x), 1 - 2 * (x * x + y * y)],
    ])


def to_quaternion(r):
    a, b, c = r[0, 0], r[1, 1], r[2, 2]
    wx, wy, wz = r[2, 1] - r[1, 2], r[0, 2] - r[2, 0], r[1, 0] - r[0, 1]
    xy, xz, yz = r[1, 0] + r[0, 1], r[0, 2] + r[2, 0], r[2, 1] + r[1, 2]
    products = np.array([
        [1 + a + b + c, wx, wy, wz],
        [wx, 1 + a - b - c, xy, xz],
        [wy, xy, 1 - a + b - c, yz],
        [wz, xz, yz, 1 - a - b + c],
    ])
    big = int(np.argmax(np.diag(products)))
    q = products[big] / (2 * np.sqrt(products[big, big]))
    return q / np.linalg.norm(q)


def drone_after_turns(quats, mount, points):
    whole = mount
    for q in quats:
        whole = to_matrix(q) @ whole
    q = to_quaternion(whole)
    first = q[np.argmax(np.abs(q) > 1e-6)]
    if q[0] < -1e-6:
        q = -q
    return points @ whole.T, q


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        quats = data[at:at + 4 * k].reshape(k, 4)
        at += 4 * k
        mount = data[at:at + 9].reshape(3, 3)
        at += 9
        points = data[at:at + 3 * n].reshape(n, 3)
        at += 3 * n
        turned, q = drone_after_turns(quats, mount, points)
        print("\n".join("%.8f %.8f %.8f" % tuple(p) for p in turned.tolist()))
        print("%.8f %.8f %.8f %.8f" % tuple(q.tolist()))


main()
