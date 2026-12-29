import json

for _ in range(int(input())):
    case = json.loads(input())
    limit, plays = case["max_tries"], case["plays"]
    waiting, round_no = list(case["messages"]), 1
    done, dead, left, calls = [], [], [], 0
    while waiting and not left:
        again = []
        for i, m in enumerate(waiting):
            play = plays.get(m["id"], ["ok"])
            word = play[round_no - 1] if round_no <= len(play) else play[-1]
            calls += 1
            if word == "ok":
                done.append(m["id"])
            elif word == "Down":
                left = [x["id"] for x in waiting[i:] + again]
                break
            elif word == "Unreadable" or round_no == limit:
                dead.append({"message": m, "tries": round_no, "reason": word})
            else:
                again.append(m)
        waiting, round_no = again, round_no + 1
    print(json.dumps({"done": done, "dead": dead, "left": left, "calls": calls}, sort_keys=True))
