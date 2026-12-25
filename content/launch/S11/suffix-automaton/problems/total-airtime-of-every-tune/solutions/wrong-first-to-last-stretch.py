import sys


s = sys.stdin.read().split()[0]
nx, link, length, first, last_, times = [{}], [-1], [0], [10**9], [-1], [0]
last = 0
for i, c in enumerate(s):
    cur = len(nx)
    nx.append({})
    link.append(0)
    length.append(i + 1)
    first.append(i)
    last_.append(i)
    times.append(1)
    p = last
    while p >= 0 and c not in nx[p]:
        nx[p][c] = cur
        p = link[p]
    if p >= 0:
        q = nx[p][c]
        if length[q] == length[p] + 1:
            link[cur] = q
        else:
            clone = len(nx)
            nx.append(dict(nx[q]))
            link.append(link[q])
            length.append(length[p] + 1)
            first.append(10**9)
            last_.append(-1)
            times.append(0)
            while p >= 0 and nx[p].get(c) == q:
                nx[p][c] = clone
                p = link[p]
            link[q] = link[cur] = clone
    last = cur
total = 0
for v in sorted(range(1, len(nx)), key=length.__getitem__, reverse=True):
    p = link[v]
    first[p] = min(first[p], first[v])
    last_[p] = max(last_[p], last_[v])
    times[p] += times[v]
    low, high, span, m = length[p], length[v], last_[v] - first[v], times[v]
    cut = high if m == 1 else max(low, min(high, span // (m - 1)))
    total += m * (cut * (cut + 1) - low * (low + 1)) // 2
    total += (high * (high + 1) - cut * (cut + 1)) // 2 + span * (high - cut)
print(total)
