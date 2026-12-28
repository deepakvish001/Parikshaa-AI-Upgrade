import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        H, W, N, S, K, T, keep, area_min = [int(x) for x in data[at:at + 8]]
        at += 8
        scores = [float(x) for x in data[at:at + N]]
        at += N
        classes = [int(x) for x in data[at:at + N]]
        at += N
        masks = []
        for _ in range(N):
            rows = data[at:at + H]
            at += H
            masks.append({(r, c) for r in range(H) for c in range(W) if rows[r][c] == "1"})
        stuff = {(r, c): int(data[at + r * W + c]) for r in range(H) for c in range(W)}
        at += H * W
        truth_class = [int(x) for x in data[at:at + S]]
        at += S
        true_sets = [set() for _ in range(S + 1)]
        for r in range(H):
            for c in range(W):
                true_sets[int(data[at + r * W + c])].add((r, c))
        at += H * W

        free = set(stuff)
        painted = []
        waiting = list(range(N))
        while waiting:
            best = waiting[0]
            for i in waiting:
                if scores[i] > scores[best]:
                    best = i
            waiting.remove(best)
            part = masks[best] & free
            if part and len(part) * 100 >= keep * len(masks[best]):
                painted.append((classes[best], part))
                free -= part
        for k in range(T, K):
            part = {p for p in free if stuff[p] == k}
            if len(part) >= area_min:
                painted.append((k, part))
                free -= part

        void = true_sets[0]
        quality = []
        for k in range(K):
            total, tp, fp = 0.0, 0, 0
            matched = set()
            for kind, part in painted:
                if kind != k:
                    continue
                known = part - void
                found = False
                for g in range(1, S + 1):
                    if truth_class[g - 1] == k:
                        both, either = len(known & true_sets[g]), len(known | true_sets[g])
                        if both * 2 > either:
                            total += both / either
                            found = True
                            matched.add(g)
                if found:
                    tp += 1
                elif 2 * len(part & void) <= len(part):
                    fp += 1
            fn = sum(1 for g in range(1, S + 1) if truth_class[g - 1] == k and g not in matched)
            below = tp + fp / 2 + fn / 2
            quality.append(total / below if below else -1.0)
        used = [q for q in quality if q >= 0]
        final = [[0] * W for _ in range(H)]
        for number, (_, part) in enumerate(painted, 1):
            for r, c in part:
                final[r][c] = number
        print(*[len(painted)] + [kind for kind, _ in painted])
        for row in final:
            print(*row)
        print(" ".join("%.6f" % q for q in quality + [sum(used) / len(used)]))


main()
