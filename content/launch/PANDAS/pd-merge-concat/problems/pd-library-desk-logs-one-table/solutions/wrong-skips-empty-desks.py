import sys

import pandas as pd


def day_log(logs):
    parts = [log.assign(desk=number) for number, log in enumerate([x for x in logs if len(x)], start=1)]
    whole = pd.concat(parts, ignore_index=True)
    return whole[["desk", "book_id", "member"]]


def main():
    d = sys.stdin.read().split()
    p = 1
    for _ in range(int(d[0])):
        k, q = int(d[p]), int(d[p + 1])
        p += 2
        logs = []
        for _ in range(k):
            r = int(d[p])
            p += 1
            part = d[p:p + 2 * r]
            p += 2 * r
            logs.append(pd.DataFrame({
                "book_id": pd.Series([int(x) for x in part[0::2]], dtype="int64"),
                "member": pd.Series([int(x) for x in part[1::2]], dtype="int64"),
            }))
        log = day_log(logs)
        print(len(log))
        for x in d[p:p + q]:
            hit = log[log.index == int(x)]
            for row in zip(hit["desk"].tolist(), hit["book_id"].tolist(), hit["member"].tolist()):
                print(*row)
        p += q


main()
