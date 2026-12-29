import json
from hashlib import sha256


def seal(secret, text):
    key = secret.encode()
    if len(key) > 64:
        key = sha256(key).digest()
    key += bytes(64 - len(key))
    inner = sha256(bytes(b ^ 0x36 for b in key) + text).digest()
    return sha256(bytes(b ^ 0x5C for b in key) + inner).hexdigest()


def one(x):
    return json.dumps(x, ensure_ascii=False)


for _ in range(int(input())):
    case = json.loads(input())
    r = case["request"]
    method, now = r["method"].upper(), str(case["time"])
    headers = {"X-Key": case["key_id"], "X-Time": now}
    body = ""
    if r["record"] is not None:
        body = "{" + ",".join(one(k) + ":" + one(v) for k, v in r["record"].items()) + "}"
        headers["Content-Type"] = "application/json"
    text = method + "\n" + r["path"] + "\n" + now + "\n" + sha256(body.encode()).hexdigest()
    headers["X-Seal"] = seal(case["secret"], text.encode())
    print(json.dumps({"method": method, "path": r["path"], "headers": headers, "body": body, "returned": True}, sort_keys=True))
