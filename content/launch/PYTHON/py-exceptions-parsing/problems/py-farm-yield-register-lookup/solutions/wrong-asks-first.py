import sys


class Register(dict):
    def __init__(self, data, nicknames):
        super().__init__(data)
        self.nicknames = nicknames

    def __missing__(self, key):
        return self[self.nicknames[key]]


def field_yield(name, sacks, acres):
    if name not in sacks or name not in acres:
        return "missing"
    try:
        count = sacks[name]
        size = acres[name]
        return str(count // size)
    except KeyError:
        return "missing"
    except TypeError:
        return "pending"
    except ZeroDivisionError:
        return "fallow"


def main():
    words = sys.stdin.read().split()
    a, b, c, q = map(int, words[:4])
    pairs = [(words[i], words[i + 1]) for i in range(4, 4 + 2 * (a + b + c), 2)]
    nicknames = dict(pairs[a + b:])
    acres = Register({k: int(v) for k, v in pairs[:a]}, nicknames)
    sacks = Register({k: None if v == "-" else int(v) for k, v in pairs[a:a + b]}, nicknames)
    for name in words[4 + 2 * (a + b + c):]:
        print(field_yield(name, sacks, acres))


main()
