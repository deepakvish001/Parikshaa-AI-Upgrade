import json


def judge_times(messages, asked, cutoff):
    offsets = {}
    for m in messages:
        if m["from"] == "gateway":
            limits = offsets.setdefault(m["to"], [None, None])
            high = m["got"] - m["sent"]
            limits[1] = high if limits[1] is None else min(limits[1], high)
        else:
            limits = offsets.setdefault(m["from"], [None, None])
            low = m["sent"] - m["got"]
            limits[0] = low if limits[0] is None else max(limits[0], low)

    verdicts = []
    for a in asked:
        low, high = (0, 0) if a["machine"] == "gateway" else offsets.get(a["machine"], [None, None])
        if low is not None and high is not None and low > high:
            verdicts.append("clock changed")
        elif low is not None and high is not None:
            verdicts.append("before" if a["at"] - (low + high) // 2 < cutoff else "not before")
        elif low is not None and a["at"] - low < cutoff:
            verdicts.append("before")
        elif high is not None and a["at"] - high >= cutoff:
            verdicts.append("not before")
        else:
            verdicts.append("cannot say")
    return {"offsets": offsets, "verdicts": verdicts}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_times(case["messages"], case["asked"], case["cutoff"]), sort_keys=True))


main()
