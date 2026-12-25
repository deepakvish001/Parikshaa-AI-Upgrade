import sys

import pandas as pd


def most_urgent(patients, k):
    bar = patients["urgency"].nlargest(k).min()
    return patients[patients["urgency"] >= bar]


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, k = int(data[pos]), int(data[pos + 1])
        pos += 2
        block = data[pos:pos + 2 * n]
        pos += 2 * n
        patients = pd.DataFrame({"name": block[0::2], "urgency": [int(x) for x in block[1::2]]})
        names = most_urgent(patients, k)["name"].tolist()
        print(len(names), *names)


main()
