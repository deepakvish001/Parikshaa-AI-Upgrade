import sys
import pandas as pd


def pick_stalls(stalls, budget, max_wait):
    cheap_and_quick = (stalls["price"] <= budget) & (stalls["wait"] <= max_wait)
    return stalls[(stalls["price"] <= budget) & ((stalls["wait"] <= max_wait) | (stalls["coupon"] == 1))]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, budget, max_wait = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        block = data[pos:pos + 4 * n]
        pos += 4 * n
        stalls = pd.DataFrame({
            "code": block[0::4],
            "price": [int(x) for x in block[1::4]],
            "wait": [int(x) for x in block[2::4]],
            "coupon": [int(x) for x in block[3::4]],
        })
        picked = pick_stalls(stalls, budget, max_wait)
        print(" ".join(picked["code"].tolist()) or "NONE")


main()
