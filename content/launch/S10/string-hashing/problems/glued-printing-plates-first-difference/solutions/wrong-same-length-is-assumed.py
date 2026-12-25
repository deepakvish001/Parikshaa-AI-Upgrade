import sys


M = (1 << 61) - 1
B = 131542391


def first_differences(plates, asks):
    # plates[i] is ("C", word) or ("G", a, b) with 1-based a, b
    size, value, power, pre = [0], [0], [1], [None]
    left, right = [0], [0]
    for plate in plates:
        if plate[0] == "C":
            p = [0]
            for ch in plate[1]:
                p.append((p[-1] * B + ord(ch)) % M)
            a = b = 0
            size.append(len(plate[1]))
            value.append(p[-1])
            power.append(pow(B, len(plate[1]), M))
        else:
            p = None
            a, b = plate[1], plate[2]
            size.append(size[a] + size[b])
            value.append((value[a] * power[b] + value[b]) % M)
            power.append(power[a] * power[b] % M)
        pre.append(p)
        left.append(a)
        right.append(b)

    def prefix(v, k):
        h = 0
        while pre[v] is None:
            a = left[v]
            if k <= size[a]:
                v = a
            else:
                h = (h * power[a] + value[a]) % M
                k -= size[a]
                v = right[v]
        return (h * pow(B, k, M) + pre[v][k]) % M

    answers = []
    for x, y in asks:
        short = min(size[x], size[y])
        if size[x] == size[y] and value[x] == value[y]:
            answers.append(0)
            continue
        if size[x] != size[y]:
            answers.append(short + 1)
            continue
        lo, hi = 0, short
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if prefix(x, mid) == prefix(y, mid):  # viz: probe
                lo = mid
            else:
                hi = mid - 1
        answers.append(lo + 1)  # viz: answer
    return answers


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    at, plates = 2, []
    for _ in range(m):
        if data[at] == "C":
            plates.append(("C", data[at + 1]))
            at += 2
        else:
            plates.append(("G", int(data[at + 1]), int(data[at + 2])))
            at += 3
    asks = [(int(data[at + 2 * i]), int(data[at + 2 * i + 1])) for i in range(q)]
    print("\n".join(map(str, first_differences(plates, asks))))


main()
