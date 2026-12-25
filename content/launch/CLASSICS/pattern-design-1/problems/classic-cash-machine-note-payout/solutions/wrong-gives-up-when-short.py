import sys


values = []
stock = []


def set_notes(note_values):
    # The note values, from the smallest to the largest. The machine starts empty.
    values[:] = note_values
    stock[:] = [0] * len(note_values)


def deposit(counts):
    # Add counts[i] notes of the i-th value.
    for i, c in enumerate(counts):
        stock[i] += c  # viz: put


def withdraw(amount):
    # Return the notes given of each value, or an empty list if the machine refuses.
    paid = [0] * len(values)
    rest = amount
    for i in reversed(range(len(values))):
        paid[i] = rest // values[i]
        if paid[i] > stock[i]:
            return []
        rest -= paid[i] * values[i]
    if rest:
        return []  # viz: refuse
    for i in range(len(values)):
        stock[i] -= paid[i]
    return paid  # viz: pay


def main():
    data = sys.stdin.read().split()
    m, q = int(data[0]), int(data[1])
    set_notes([int(x) for x in data[2:2 + m]])
    i = 2 + m
    out = []
    for _ in range(q):
        if data[i] == "in":
            deposit([int(x) for x in data[i + 1:i + 1 + m]])
            i += 1 + m
        else:
            paid = withdraw(int(data[i + 1]))
            out.append(" ".join(map(str, paid)) if paid else "-1")
            i += 2
    print("\n".join(out))


main()
