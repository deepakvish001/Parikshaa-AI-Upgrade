import sys

MAX_DEPTH = 1000000
# cnt[v]: how many wells of depth v we have already walked past in this test.
cnt = [0] * (MAX_DEPTH + 1)


def count_pairs(depths, d):
    ans = 0
    for k in range(len(depths)):
        x = depths[k]
        need = d - x  # the partner depth that makes x + need == d
        found = 0
        if 0 <= need <= MAX_DEPTH:
            found = cnt[need]  # only earlier wells are in cnt, so i < j and no well pairs with itself
        ans += found
        cnt[x] += 1  # viz: add
    # Reset only the boxes this test touched, so the next test starts clean.
    for x in depths:
        cnt[x] = 0
    return ans


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, d = int(data[pos]), int(data[pos + 1])
        pos += 2
        depths = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(count_pairs(depths, d)))
    sys.stdout.write("\n".join(out) + "\n")


main()
