import sys


def main():
    read = sys.stdin.readline
    for _ in range(int(read())):
        n, d, b = map(int, read().split())
        w = list(map(int, read().split()))
        length = sum(v * v for v in w) ** 0.5
        signed, limits_pass, limits_fail = [], [], []
        for _ in range(n):
            row = list(map(int, read().split()))
            z = sum(p * q for p, q in zip(w, row))
            signed.append(z + b if row[d] == 1 else -(z + b))
            # a pass is on the border when b is -z; more b helps passes, less b helps fails
            (limits_pass if row[d] == 1 else limits_fail).append(-z)
        low = sorted(signed)[0]
        need_more = sorted(limits_pass)[-1]
        need_less = sorted(limits_fail)[0]
        new_b = (need_more + need_less) / 2
        gap = min(new_b - need_more, need_less - new_b) / length
        print("%.9f %.9f %.9f" % (low / length, new_b, gap))
        print(*[i for i in range(n) if signed[i] == low])


main()
