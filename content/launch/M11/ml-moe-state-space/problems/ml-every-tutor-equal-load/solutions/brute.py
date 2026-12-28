import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, E, cap = data[at:at + 3]
        at += 3
        best = {(0,) * E: (0, ())}
        for _ in range(n):
            row = data[at:at + E]
            at += E
            grown = {}
            for loads, (total, picks) in best.items():
                for e in range(E):
                    if loads[e] < cap:
                        key = loads[:e] + (loads[e] + 1,) + loads[e + 1:]
                        value = total + row[e]
                        if key not in grown or value > grown[key][0]:
                            grown[key] = (value, picks + (e,))
            best = grown
        print(*max(best.values())[1])


main()
