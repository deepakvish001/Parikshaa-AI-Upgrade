import sys


def main():
    s, t = sys.stdin.read().split()
    limit = max(len(s), len(t))
    seen = {t}
    queue = [t]
    for w in queue:
        near = []
        for i in range(len(w) - 1):
            if w[i] == w[i + 1]:
                near.append(w[:i] + w[i + 2:])
        for i in range(len(w) - 2):
            near.append(w[:i] + w[i:i + 3][::-1] + w[i + 3:])
        if len(w) + 2 <= limit:
            for i in range(len(w) + 1):
                for c in "abc":
                    near.append(w[:i] + c + c + w[i:])
        for v in near:
            if v not in seen:
                seen.add(v)
                queue.append(v)
    total = 0
    for i in range(len(s)):
        for j in range(i + 1, len(s) + 1):
            total += s[i:j] in seen
    print(total)


main()
