import sys


def main():
    data = sys.stdin.buffer.read().split()
    pos = 0
    regs = []
    for _ in range(3):
        k = int(data[pos])
        pos += 1
        regs.append([int(x) for x in data[pos:pos + k]])
        pos += k
    cnt = {}   # member id -> in how many registers it appears
    for r in range(3):
        for x in set(regs[r]):   # a set: each register counts an id once
            cnt[x] = cnt.get(x, 0) + 1   # viz: mark
    ans = sorted(x for x in cnt if cnt[x] >= 2)
    out = [str(len(ans))]
    if ans:
        out.append(" ".join(map(str, ans)))
    sys.stdout.write("\n".join(out) + "\n")


main()
