import json


def one_press(layers):
    starts, length = [0], float("inf")
    for layer in reversed(layers):
        one_try = min(layer["timeout"], length)
        begins = [k * (one_try + layer["wait"]) for k in range(layer["tries"])]
        starts = [b + s for b in begins for s in starts]
        length = begins[-1] + one_try
    lasts = layers[-1]["timeout"]
    changes = sorted([(s, 1) for s in starts] + [(s + lasts, -1) for s in starts], key=lambda c: (c[0], -c[1]))
    now_open = most = 0
    for _, change in changes:
        now_open += change
        most = max(most, now_open)
    late = sum(1 for s in starts if s >= length)
    return {"calls": len(starts), "failed_at": length, "late": late, "most_open": most}


def main():
    for _ in range(int(input())):
        print(json.dumps(one_press(json.loads(input())), sort_keys=True))


main()
