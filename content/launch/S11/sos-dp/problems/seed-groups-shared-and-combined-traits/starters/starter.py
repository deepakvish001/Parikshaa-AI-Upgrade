from operator import add, sub

MOD = 1000000007


def add_up(none, every, free):
    return map(add, none, every)


def take_away(none, every, free):
    return map(sub, free, map(add, none, every))


def combine(v, m, fn):
    # replace the digit 2 slice by fn(digit 0, digit 1, digit 2) for every ternary digit
    total = len(v)
    step = 1
    for _ in range(m):
        block = 3 * step
        if step * step < total:
            for off in range(step):
                v[off + 2 * step::block] = fn(v[off::block], v[off + step::block], v[off + 2 * step::block])
        else:
            for start in range(0, total, block):
                v[start + 2 * step:start + block] = fn(v[start:start + step], v[start + step:start + 2 * step], v[start + 2 * step:start + block])
        step = block


def exact_groups(m, a, orders):
    # TODO: your code here
    return []


def main():
    # read the input, solve, print
    pass


main()
