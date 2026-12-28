import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, kind, t = A[0], A[1], A[2]
npr = np.random.default_rng(seed)
out = [str(t)]
for made in range(t):
    if kind == "big":
        many, photos, centres, width, rounds = A[3], A[4], A[5], A[6], A[7]
    else:
        top = A[3]
        many, photos, centres, width, rounds = rng.randint(2, 4), rng.randint(1, top), rng.randint(1, top), rng.randint(2, 5), rng.choice([1, 2, 3, 5])
    eps, tau = rng.choice([0.05, 0.1, 0.25, 0.5]), rng.choice([0.1, 0.2, 0.5])
    if kind == "tiny":
        eps, tau = rng.choice([0.001, 0.002, 0.005]), rng.choice([0.001, 0.05])
    if kind == "big":
        eps, tau = (0.05, 0.1) if made % 2 == 0 else (0.001, 0.1)
    if kind == "onephoto":
        photos = 1
    if kind == "onecentre":
        centres = 1
    protos = npr.normal(0, 1, (centres, width)) * npr.uniform(0.5, 3, (centres, 1))
    base = npr.normal(0, 1, (photos, width))
    if kind == "collapse":
        base = np.abs(base) * 0.2 + protos[0]
    views = np.stack([(base + npr.normal(0, 0.4, base.shape)) * npr.uniform(0.5, 2, (photos, 1)) for _ in range(many)])
    if kind == "same":
        views[:] = views[0]
    if kind == "twins":
        protos[:] = protos[0]
    for block in (views, protos):
        np.round(block, 2, out=block)
        np.clip(block, -9, 9, out=block)
        block[np.sqrt((block ** 2).sum(axis=-1)) < 0.2] = 1
    out.append("%d %d %d %d %g %g %d" % (many, photos, centres, width, eps, tau, rounds))
    for row in np.concatenate([views.reshape(-1, width), protos]).tolist():
        out.append(" ".join("%g" % (v + 0) for v in row))
print("\n".join(out))
