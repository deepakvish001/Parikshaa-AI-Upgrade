import sys


# Wrong: meant b[(i + k) % n] = a[i] but wrote b[i] = a[(i + k) % n]. Box i now takes the song
# from k slots further on, which moves every song k slots towards the FRONT: a left rotation.
def rotate_right(a, k):
    n = len(a)
    k = k % n
    b = [0] * n
    for i in range(n):
        b[i] = a[(i + k) % n]
    return b


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
print(" ".join(map(str, rotate_right(a, k))))
