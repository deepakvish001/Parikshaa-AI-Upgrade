import sys
import pandas as pd


def day_end(stock, delivery, sold):
    have = stock.set_index("item")["qty"]
    came = delivery.set_index("item")["qty"]
    gone = sold.set_index("item")["qty"]
    order = have.index.append(came.index[~came.index.isin(have.index)])
    out = pd.DataFrame({
        "before": have.reindex(order, fill_value=0),
        "in": came.reindex(order, fill_value=0),
        "sold": gone.reindex(order, fill_value=0),
    })
    out["after"] = out["before"] + out["in"] - out["sold"]
    return out


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        sizes = [int(data[pos]), int(data[pos + 1]), int(data[pos + 2])]
        pos += 3
        tables = []
        for size in sizes:
            tables.append(pd.DataFrame({
                "item": pd.Series(data[pos:pos + 2 * size:2], dtype="str"),
                "qty": pd.Series([int(x) for x in data[pos + 1:pos + 2 * size:2]], dtype="int64"),
            }))
            pos += 2 * size
        out = day_end(*tables)
        print(len(out))
        for row in zip(out.index, out["before"], out["in"], out["sold"], out["after"]):
            print(*row)


main()
