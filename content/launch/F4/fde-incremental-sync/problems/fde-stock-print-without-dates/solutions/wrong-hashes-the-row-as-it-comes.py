import sys
import hashlib
import json


def lots_to_send(rows, fields, notebook):
    send = []
    for row in rows:
        text = json.dumps({f: v for f, v in row.items() if f in fields and v is not None})
        mark = hashlib.sha256(text.encode()).hexdigest()
        if notebook.get(row["lot"]) != mark:
            send.append(row["lot"])
            notebook[row["lot"]] = mark
    return send


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        saved, out = "{}", []
        for rows in case["nights"]:
            notebook = json.loads(saved)
            out.append(lots_to_send(rows, case["fields"], notebook))
            for lot, text in notebook.items():
                if not isinstance(text, str) or len(text) > 64:
                    sys.exit("the notebook takes texts of at most 64 characters, not this for %s: %.80r" % (lot, text))
            saved = json.dumps(notebook)
        print(json.dumps(out))


main()
