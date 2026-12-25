import sys

import pandas as pd


def search_titles(titles, query):
    s = pd.Series(titles, dtype="str").str.strip()
    hit = s.str.contains(query, case=False, regex=False)
    return s[hit].tolist()


def main():
    lines = sys.stdin.read().split("\n")
    pos = 1
    for _ in range(int(lines[0])):
        n = int(lines[pos])
        query = lines[pos + 1]
        titles = [x[1:-1] for x in lines[pos + 2:pos + 2 + n]]
        pos += 2 + n
        found = search_titles(titles, query)
        print(str(len(found)) + "|" + "".join(x + "|" for x in found))


main()
