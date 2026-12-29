import json


def usable(x):
    return isinstance(x, str) and len(x.split()) > 0


def as_object(body):
    try:
        got = json.loads(body)
    except ValueError:
        return {}
    return got if isinstance(got, dict) else {}


def judge(status, body):
    o = as_object(body)
    e, many = o.get("error"), o.get("errors")
    forms = [
        (isinstance(e, dict), lambda: (e.get("code"), e.get("message"))),
        (isinstance(many, list) and many != [], lambda: ("CHECK_FIELDS", "; ".join("%s: %s" % (m["field"], m["reason"]) for m in many))),
        (usable(e), lambda: (None, e)),
        (o.get("ok") is False, lambda: ("REFUSED", o.get("reason"))),
        (not 200 <= status <= 299, lambda: (None, None)),
    ]
    fits = [make for ok, make in forms if ok]
    if not fits:
        return None
    code, message = fits[0]()
    return {"code": code if usable(code) else "HTTP_%d" % status, "message": message if usable(message) else "no message given", "again": status in (429, 502, 503, 504)}


for _ in range(int(input())):
    c = json.loads(input())
    print(json.dumps(judge(c["status"], c["body"]), sort_keys=True))
