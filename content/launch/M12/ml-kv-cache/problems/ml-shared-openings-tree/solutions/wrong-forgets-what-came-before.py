import sys


def shared_hits(prompts, B, C):
    last_use = {}
    hits = []
    for now, tokens in enumerate(prompts, 1):
        whole = len(tokens) // B
        path = [tuple(tokens[B * i:B * (i + 1)]) for i in range(whole)]
        found = 0
        while found < whole and path[found] in last_use:
            last_use[path[found]] = now
            found += 1
        hits.append(found)
        for opening in path[found:]:
            if len(last_use) == C:
                inner = set(a[:-B] for a in last_use)
                leaves = [a for a in last_use if a not in inner and a not in path]
                if not leaves:
                    break
                del last_use[min(leaves, key=lambda a: last_use[a])]
            last_use[opening] = now
    return hits, len(last_use)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        q, B, C = data[at:at + 3]
        at += 3
        prompts = []
        for _ in range(q):
            n = data[at]
            prompts.append(data[at + 1:at + 1 + n])
            at += 1 + n
        hits, size = shared_hits(prompts, B, C)
        print(" ".join(map(str, hits)))
        print(size)


main()
