import json


def number_sources(question, passages, limit):
    def clean(text):
        return " ".join(text.split()).replace("[", "(").replace("]", ")")

    lines, ids, seen = ["Sources:"], [], set()
    for p in passages:
        if len(ids) == limit:
            break
        text = clean(p["text"])
        if not text or p["text"] in seen:
            continue
        seen.add(p["text"])
        ids.append(p["id"])
        lines.append(f"[{len(ids)}] {clean(p['title'])}, page {p['page']}: {text}")
    if not ids:
        return {"prompt": None, "sources": []}
    lines += ["", "Question: " + clean(question)]
    return {"prompt": "\n".join(lines), "sources": ids}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(number_sources(case["question"], case["passages"], case["limit"]), sort_keys=True))


main()
