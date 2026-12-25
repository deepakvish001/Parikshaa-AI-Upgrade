import sys


def main():
    lines = sys.stdin.read().split("\n")
    n, q = map(int, lines[0].split())
    chart = ["."] * n
    printed = 0
    out = []
    for i in range(1, q + 1):
        p = lines[i].split()
        book = p[0] == "B"
        k, jam = int(p[1]), int(p[2])
        trial = list(chart)
        result = "ok"
        calls = 0
        for j in range(k):
            s = int(p[3 + j])
            if s < 1 or s > n:
                result = "bad seat"
                break
            if (trial[s - 1] != ".") == book:
                result = "clash"
                break
            trial[s - 1] = p[3 + k][j] if book else "."
            calls += 1
            if calls == jam:
                result = "jam"
                break
            printed += 1
        if result == "ok":
            chart = trial
        out.append("%s %s %d %d" % (result, "".join(chart), n - chart.count("."), printed))
    print("\n".join(out))


main()
