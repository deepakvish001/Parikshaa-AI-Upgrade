import hashlib
import json


def digest_of(body):
    return hashlib.sha256(json.dumps(body, sort_keys=True).encode()).hexdigest()[:12]


def seal_of(prev, n, digest):
    return digest_of([prev, n, digest])


def check_book(lines, slips, emptied, start, digest_of, seal_of):
    findings, seals = [], {}
    last_n, last_seal = 0, start
    for line in lines:
        n = line["n"]
        if n != last_n + 1:
            findings.append([n, "gap"])
        if line["prev"] != last_seal:
            findings.append([n, "loose"])
        if seal_of(line["prev"], n, line["digest"]) != line["seal"]:
            findings.append([n, "seal"])
        if line["body"] is None:
            if n not in emptied:
                findings.append([n, "empty"])
        elif digest_of(line["body"]) != line["digest"]:
            findings.append([n, "body"])
        last_n, last_seal = n, seal_of(line["prev"], n, line["digest"])
        seals[n] = line["seal"]

    window, proven, before = None, 0, 0
    for slip in slips:
        if seals.get(slip["n"]) != slip["seal"]:
            window = [before + 1, slip["n"]]
            break
        before = slip["n"]
        if not findings or before < findings[0][0]:
            proven = before
    return {"findings": findings, "window": window, "proven": proven}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        out = check_book(c["lines"], c["slips"], set(c["emptied"]), c["start"], digest_of, seal_of)
        print(json.dumps(out, sort_keys=True))


main()
