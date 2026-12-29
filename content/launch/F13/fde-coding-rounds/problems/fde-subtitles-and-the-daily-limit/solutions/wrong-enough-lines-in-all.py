import json


def plan_films(limits, films):
    def play(some):
        """The days for these films, or None when one of them is late."""
        waiting = [[f["due"], f["ready"], f["lines"], f["name"]] for f in some]
        waiting.sort(key=lambda w: w[0])
        days = []
        for day, room in enumerate(limits):
            today = {}
            for w in waiting:
                due, ready, lines, name = w
                if lines and ready <= day:
                    sent = min(lines, room)
                    if sent:
                        today[name] = sent
                    room -= sent
                    w[2] -= sent
                if w[2] and due <= day:
                    return None
            days.append(today)
        return days

    accepted, refused = [], []
    days = play(accepted)
    for film in films:
        trial = play(accepted + [film])
        some = accepted + [film]
        if trial is None and all(sum(f["lines"] for f in some if f["due"] <= d) <= sum(limits[:d + 1]) for d in range(len(limits))):
            accepted.append(film)
            continue
        if trial is None:
            refused.append(film["name"])
        else:
            accepted.append(film)
            days = trial
    return {"refused": refused, "days": days}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(plan_films(case["limits"], case["films"]), sort_keys=True))


main()
