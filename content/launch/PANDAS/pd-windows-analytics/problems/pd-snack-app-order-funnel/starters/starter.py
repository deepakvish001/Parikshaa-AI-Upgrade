import sys
import pandas as pd


def city_funnel(users, events, w):
    # TODO: return a DataFrame with columns city, viewed, carted, paid and rate
    return pd.DataFrame({"city": users["city"], "viewed": 0, "carted": 0, "paid": 0, "rate": 0.0})


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        u, e, w = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        a = data[pos:pos + 2 * u]
        pos += 2 * u
        b = data[pos:pos + 3 * e]
        pos += 3 * e
        users = pd.DataFrame({"user": pd.Series(a[0::2], dtype="str"), "city": pd.Series(a[1::2], dtype="str")})
        events = pd.DataFrame({"user": pd.Series(b[0::3], dtype="str"), "minute": pd.Series([int(x) for x in b[1::3]], dtype="int64"), "step": pd.Series(b[2::3], dtype="str")})
        res = city_funnel(users, events, w)
        for c, x, y, z, r in zip(*[res[col].tolist() for col in ("city", "viewed", "carted", "paid", "rate")]):
            print(c, int(x), int(y), int(z), "NaN" if pd.isna(r) else "%.4f" % r)


main()
