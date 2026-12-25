import sys
from collections import Counter


def after_dinner(store, asked):
    have = Counter(store)
    want = Counter(asked)
    left = Counter(have)
    left.subtract(want)
    short = Counter(want)
    short.subtract(have)
    return left, short


def show(name, items):
    print(name, " ".join(f"{k}={items[k]}" for k in sorted(items)) or "-")


def read_list():
    return [w for w in sys.stdin.readline().split() if w != "-"]


store = read_list()
asked = read_list()
left, short = after_dinner(store, asked)
show("left:", left)
show("short:", short)
print("pieces:", len(store), len(asked))
