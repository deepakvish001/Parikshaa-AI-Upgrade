import json


def plan_batches(tools, calls, limit):
    def things(pairs, args):
        return [(kind, args.get(name) if name is not None else None) for kind, name in pairs]

    def meet(a, b):
        return any(k1 == k2 and (x1 is None or x2 is None or x1 == x2) for k1, x1 in a for k2, x2 in b)

    batches, placed = [], []
    for call in calls:
        tool = tools[call["tool"]]
        reads, writes = things(tool["reads"], call["args"]), things(tool["writes"], call["args"])
        at = 0
        for old_at, old_reads, old_writes in placed:
            if meet(writes, old_writes) or meet(writes, old_reads) or meet(reads, old_writes):
                at = max(at, old_at + 1)
        at = max(at, len(batches) - 1)
        while at < len(batches) and len(batches[at]) >= limit:
            at += 1
        if at == len(batches):
            batches.append([])
        batches[at].append(call["id"])
        placed.append((at, reads, writes))
    return batches


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_batches(case["tools"], case["calls"], case["limit"])))


main()
