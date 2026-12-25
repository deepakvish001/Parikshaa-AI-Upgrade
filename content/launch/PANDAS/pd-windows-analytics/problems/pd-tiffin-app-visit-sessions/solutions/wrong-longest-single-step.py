import sys
import pandas as pd


def visit_summary(df, gap):
    d = df.sort_values(["user", "minute"], kind="stable")
    start = (d["user"] != d["user"].shift()) | (d["minute"].diff() > gap) | (d["action"].shift() == "pay")
    d = d.assign(visit=start.cumsum(), is_pay=d["action"] == "pay")
    v = d.groupby("visit").agg(user=("user", "first"), first=("minute", "min"), last=("minute", "max"), paid=("is_pay", "max"))
    v["length"] = v["last"] - v["first"]
    res = v.groupby("user").agg(visits=("length", "size"), paid=("paid", "sum"), longest=("length", "max"))
    res["longest"] = d["minute"].diff().where(~start, 0).groupby(d["user"]).max().astype("int64")
    return res.reset_index()


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, gap = int(data[pos]), int(data[pos + 1])
        pos += 2
        part = data[pos:pos + 3 * n]
        pos += 3 * n
        df = pd.DataFrame({"user": part[0::3], "minute": [int(x) for x in part[1::3]], "action": part[2::3]})
        res = visit_summary(df, gap)
        for u, a, b, c in zip(res["user"].tolist(), res["visits"].tolist(), res["paid"].tolist(), res["longest"].tolist()):
            print(u, int(a), int(b), int(c))


main()
