import sys


def pass_trips(n, k, gates, events):
    # gates[i] = (a, b, c) of checkpoint i + 1. Return a list of (last pass, stops).
    size = 160
    unit = 1024
    gates = list(gates)
    tables = [None] * (n // size + 1)

    def build(block):
        table = list(range(k + 1))
        for i in range(min(n, (block + 1) * size) - 1, block * size - 1, -1):
            a, b, c = gates[i]
            table[a:b + 1] = [table[c] + unit] * (b - a + 1)
        tables[block] = table
        return table

    answers = []
    for event in events:
        if event[0] == 1:
            i = event[1] - 1
            gates[i] = event[2:]
            tables[i // size] = None
            continue
        _, l, r, x = event
        l -= 1
        stops = 0
        first = (l + size - 1) // size
        last = r // size
        if first >= last:
            parts = (gates[l:r], (), ())
        else:
            parts = (gates[l:first * size], range(first, last), gates[last * size:r])
        for a, b, c in parts[0]:
            if a <= x <= b:
                stops += 1
                x = c  # viz: stop
        for block in parts[1]:
            value = (tables[block] or build(block))[x]
            x = value & 1023
            stops += value >> 10
        for a, b, c in parts[2]:
            if a <= x <= b:
                stops += 1
                x = c
        answers.append((x, stops))
    return answers


def main():
    data = sys.stdin.buffer.read().split(b"\n")
    n, k, q = map(int, data[0].split())
    gates = [tuple(map(int, row.split())) for row in data[1:n + 1]]
    events = [tuple(map(int, row.split())) for row in data[n + 1:n + q + 1]]
    print("\n".join(f"{x} {stops}" for x, stops in pass_trips(n, k, gates, events)))


main()
