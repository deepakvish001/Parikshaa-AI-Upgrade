import json


def pack(answers, head, max_input, each_out, max_output):
    bundles, blank, teacher = [], [], []
    sent, used = 0, 0
    for name, tokens in answers:
        if tokens == 0:
            blank.append(name)
            continue
        if head + tokens > max_input:
            teacher.append(name)
            used = max_input
            continue
        fits = bundles and used + tokens <= max_input and (len(bundles[-1]) + 1) * each_out <= max_output
        if not fits:
            bundles.append([])
            used = head
        bundles[-1].append(name)
        used += tokens
        sent += 1
    return {"bundles": bundles, "blank": blank, "teacher": teacher, "saved": head * (sent - len(bundles))}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(pack(c["answers"], c["head"], c["max_input"], c["each_out"], c["max_output"]), sort_keys=True))


main()
