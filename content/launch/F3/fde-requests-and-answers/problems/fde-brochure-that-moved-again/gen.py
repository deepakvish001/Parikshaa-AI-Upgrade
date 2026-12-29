import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import json
from urllib.parse import urljoin
seed, t, n, kind = A[0], A[1], A[2], A[3]
HOME = "https://sales.builder.example"
HOSTS = [HOME, HOME, "https://files.example", "https://files.example:8443", "http://sales.builder.example", "https://sales.builder.example:8443"]
print(t)
for _ in range(t):
    url = HOME + rng.choice(["/b/green.pdf", "/b/", "/b", "/b/get?id=7"])
    pages, at, chain = {}, url, [url]
    steps = rng.randint(0, n)
    for i in range(steps):
        host = rng.choice(HOSTS)
        if kind == "home":
            location = rng.choice(["f%d.pdf" % i, "/x%d/f.pdf" % i, "../f%d.pdf" % i, "?v=%d" % i, "y%d/f.pdf" % i])
        else:
            location = rng.choice([host + "/d%d/f.pdf" % i, host + "/d%d/f.pdf" % i, "f%d.pdf" % i, "/x%d/f.pdf" % i, "../f%d.pdf" % i, "?v=%d" % i, "//files.example/z%d/f.pdf" % i])
        if rng.random() < (0.3 if kind == "loop" else 0.06):
            location = rng.choice(chain)
        following = urljoin(at, location)
        pages[at] = {"status": rng.choice([301, 302, 303, 307, 308]), "location": location}
        if following in chain:
            break
        chain.append(following)
        at = following
    else:
        r = rng.random()
        if r < 0.6:
            pages[at] = {"status": 200}
        elif r < 0.7:
            pages[at] = {"status": rng.choice([301, 302]), **rng.choice([{}, {"location": ""}, {"location": None}])}
        elif r < 0.85:
            pages[at] = {"status": rng.choice([300, 304, 403, 410, 500]), "location": "/never"}
    k = len(chain) - 1
    limit = rng.choice([k, k, max(0, k - 1), k + 1, rng.randint(0, 30)])
    print(json.dumps({"url": url, "limit": min(limit, 30), "pages": pages}))
