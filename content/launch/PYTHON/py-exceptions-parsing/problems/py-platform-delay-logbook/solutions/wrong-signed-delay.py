import sys


def digits(text):
    return text != "" and all(c in "0123456789" for c in text)


def parse(line):
    words = line.split()
    if len(words) != 4:
        raise ValueError("words")
    time, train, event, delay = words
    if not (len(time) == 5 and time[2] == ":" and digits(time[:2]) and digits(time[3:]) and time[:2] <= "23" and time[3:] <= "59"):
        raise ValueError("time")
    if not (len(train) == 5 and digits(train)):
        raise ValueError("train")
    if event not in ("ARR", "DEP"):
        raise ValueError("event")
    try:
        int(delay)
    except ValueError:
        raise ValueError("delay") from None
    return time, train, int(delay)


def summarise(lines):
    bad = {}
    trains = {}
    good = 0
    last = ""
    for line in lines:
        try:
            time, train, delay = parse(line)
            if time < last:
                raise ValueError("order")
        except ValueError as e:
            bad[str(e)] = bad.get(str(e), 0) + 1
        else:
            good += 1
            last = time
            info = trains.setdefault(train, [0, 0, 0])
            info[0] += 1
            info[1] += delay
            info[2] = max(info[2], delay)
    out = [f"good {good} bad {sum(bad.values())}"]
    for reason in ("words", "time", "train", "event", "delay", "order"):
        if reason in bad:
            out.append(f"{reason} {bad[reason]}")
    for train in sorted(trains):
        out.append(" ".join([train] + [str(x) for x in trains[train]]))
    return out


def main():
    rows = sys.stdin.read().split("\n")
    print("\n".join(summarise(rows[1:int(rows[0]) + 1])))


main()
