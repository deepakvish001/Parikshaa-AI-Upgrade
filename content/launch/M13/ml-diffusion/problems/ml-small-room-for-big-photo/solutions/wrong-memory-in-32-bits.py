import sys
import numpy as np


def photo_room(photos, f, z, p, blocks, heads, size, room):
    small = (photos + f - 1) // f
    saved = 3 * photos.prod(axis=1) / (z * small.prod(axis=1))
    tokens = np.empty((len(photos), len(blocks)), dtype=np.int64)
    side = small
    for i in range(len(blocks)):
        tokens[:, i] = ((side + p - 1) // p).prod(axis=1)
        side = (side + 1) // 2
    memory = np.maximum((tokens.astype(np.int32) ** 2).astype(np.int64) @ blocks * heads * size, 1)
    return small, saved, tokens, memory, room // memory


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        N, f, z, p, L, heads, size, room = map(int, data[at:at + 8])
        at += 8
        blocks = np.array(data[at:at + L], dtype=np.int64)
        at += L
        photos = np.array(data[at:at + 2 * N], dtype=np.int64).reshape(N, 2)
        at += 2 * N
        small, saved, tokens, memory, fits = photo_room(photos, f, z, p, blocks, heads, size, room)
        for i in range(N):
            print(*map(int, small[i]), "%.6f" % saved[i], *map(int, tokens[i]), int(memory[i]), int(fits[i]))


main()
