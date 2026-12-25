import sys


def main():
    rows = sys.stdin.read().split("\n")
    c, q = map(int, rows[0].split())
    rate = list(map(int, rows[1].split()))
    out = []
    for row in rows[2:q + 2]:
        p = row.split()
        counter, job = int(p[0]), p[2]
        nums = [int(x) for x in p[4:]]
        total = sum(nums)
        if job in ("fail", "throw"):
            out.append(f"err {nums[0]}")
        elif job == "none":
            out.append("ok none")
        elif job == "pair":
            out.append(f"ok [{total},{len(nums)}]")
        elif job == "bill":
            out.append(f"ok {total * rate[counter - 1]}")
        else:
            out.append(f"ok {total}")
    print("\n".join(out))


main()
