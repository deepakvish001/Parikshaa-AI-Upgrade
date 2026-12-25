import sys
import pandas as pd


def city_funnel(users, events, w):
    def times(step, name):
        part = events.loc[events["step"] == step, ["user", "minute"]]
        return part.rename(columns={"minute": name}).sort_values(name)

    views = times("view", "view")
    chain = pd.merge_asof(views, times("cart", "cart"), by="user", left_on="view", right_on="cart", direction="forward", allow_exact_matches=False)
    chain = chain.dropna(subset=["cart"]).astype({"cart": "int64"}).sort_values("cart")
    chain = pd.merge_asof(chain, times("pay", "pay"), by="user", left_on="cart", right_on="pay", direction="forward", allow_exact_matches=False)
    carted = chain.loc[chain["cart"] - chain["view"] <= w, "user"]
    paid = chain.loc[(chain["cart"] - chain["view"] <= w) & (chain["pay"] - chain["view"] <= w), "user"]
    flags = users.assign(viewed=users["user"].isin(views["user"]), carted=users["user"].isin(carted), paid=users["user"].isin(paid))
    kinds = events.groupby("step")["user"].agg(set).to_dict()
    in_cart = users["user"].isin(kinds.get("view", set()) & kinds.get("cart", set()))
    flags = flags.assign(carted=in_cart, paid=in_cart & users["user"].isin(kinds.get("pay", set())))
    res = flags.groupby("city")[["viewed", "carted", "paid"]].sum().reset_index()
    res["rate"] = res["paid"] / res["viewed"]
    return res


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
