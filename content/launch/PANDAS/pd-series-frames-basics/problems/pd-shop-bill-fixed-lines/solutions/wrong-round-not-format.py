import sys
import pandas as pd


def bill(df):
    amount = df["qty"] * df["price"]
    out = ["item,qty,price,amount"]
    for item, qty, price, value in zip(df["item"], df["qty"], df["price"], amount):
        out.append(f"{item},{qty},{round(price, 2)},{round(value, 2)}")
    out.append(f"TOTAL,{df['qty'].sum()},,{amount.sum():.2f}")
    return out


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n = int(data[pos])
        pos += 1
        df = pd.DataFrame({
            "item": data[pos:pos + 3 * n:3],
            "qty": [int(x) for x in data[pos + 1:pos + 3 * n:3]],
            "price": [float(x) for x in data[pos + 2:pos + 3 * n:3]],
        })
        pos += 3 * n
        print("\n".join(bill(df)))


main()
