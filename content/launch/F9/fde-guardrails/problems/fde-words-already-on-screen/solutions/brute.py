import json


def visible(text, phrases, over):
    low = text.lower()
    n = len(text)
    first = [i == 0 or not low[i - 1].isalnum() for i in range(n)]
    for e in range(1, n + 1):
        if (e == n and not over) or (e < n and low[e].isalnum()):
            continue
        begins = [e - len(p) for p in phrases if e >= len(p) and low[e - len(p):e] == p and first[e - len(p)]]
        if begins:
            return min(begins), True
    if not over:
        for s in range(n):
            if first[s] and any(p[:n - s] == low[s:] for p in phrases):
                return s, False
    return n, False


for _ in range(int(input())):
    c = json.loads(input())
    text, done, shown, stop = "", 0, [], False
    for piece in c["pieces"]:
        if not stop:
            text += piece
            upto, stop = visible(text, c["phrases"], False)
            shown.append(text[done:upto])
            done = upto
        else:
            shown.append("")
    end = ""
    if not stop:
        upto, stop = visible(text, c["phrases"], True)
        end = text[done:upto]
    print(json.dumps({"shown": shown, "end": end, "stopped": stop}, sort_keys=True))
