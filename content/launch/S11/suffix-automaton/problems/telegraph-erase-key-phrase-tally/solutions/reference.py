import sys


def count_phrases(keys):
    kids, stack, typed = [{}], [0], []
    for ch in keys:
        if ch == "<":
            if len(stack) > 1:
                stack.pop()
            typed.append(-1)
        else:
            top = stack[-1]
            if ch not in kids[top]:
                kids[top][ch] = len(kids)
                kids.append({})
            stack.append(kids[top][ch])
            typed.append(stack[-1])
    nx, link, length = [{}], [-1], [0]

    def extend(last, c):
        p = last
        if c in nx[p]:
            q = nx[p][c]
            if length[q] == length[p] + 1:
                return q
            cur = None
        else:
            cur = len(nx)
            nx.append({})
            link.append(0)
            length.append(length[last] + 1)
            while p >= 0 and c not in nx[p]:
                nx[p][c] = cur
                p = link[p]
            if p < 0:
                return cur
            q = nx[p][c]
            if length[q] == length[p] + 1:
                link[cur] = q
                return cur
        clone = len(nx)
        nx.append(dict(nx[q]))
        link.append(link[q])
        length.append(length[p] + 1)
        while p >= 0 and nx[p].get(c) == q:
            nx[p][c] = clone
            p = link[p]
        link[q] = clone
        if cur is None:
            return clone
        link[cur] = clone
        return cur

    state = [0] * len(kids)
    queue = [0]
    for v in queue:  # parents come before children
        for c, child in kids[v].items():
            state[child] = extend(state[v], c)
            queue.append(child)
    total = len(nx)
    order = sorted(range(1, total), key=length.__getitem__)
    depth, jump = [0] * total, [0] * total
    for v in order:
        p = link[v]
        depth[v] = depth[p] + 1
        j = jump[p]
        jump[v] = jump[j] if depth[p] - depth[j] == depth[j] - depth[jump[j]] else p
    size = [1] * total
    for v in reversed(order):
        size[link[v]] += size[v]
    tin, free, at = [0] * total, [1] * total, [0] * total
    for v in order:
        p = link[v]
        tin[v] = free[p]
        free[p] += size[v]
        free[v] = tin[v] + 1
        at[tin[v]] = v

    def shared(a, b):  # length of the lowest common ancestor
        if depth[a] < depth[b]:
            a, b = b, a
        while depth[a] > depth[b]:
            a = jump[a] if depth[jump[a]] >= depth[b] else link[a]
        while a != b:
            if jump[a] != jump[b]:
                a, b = jump[a], jump[b]
            else:
                a, b = link[a], link[b]
        return length[a]

    live, history, answers, count = [], [], [], 0
    for node in typed:
        if node < 0:
            if history:
                t, count = history.pop()
                del live[bisect_left(live, t)]
        else:
            x = state[node]
            t = tin[x]
            i = bisect_left(live, t)
            best = 0
            if i > 0:
                best = shared(at[live[i - 1]], x)
            if i < len(live):
                best = max(best, shared(x, at[live[i]]))
            history.append((t, count))
            count += length[x] - best
            live.insert(i, t)
        answers.append(count)  # viz: key
    return answers


def main():
    keys = sys.stdin.read().split()[0]
    print("\n".join(map(str, count_phrases(keys))))


from bisect import bisect_left

main()
