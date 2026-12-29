import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import ast, json
t = ints(1, 1, 200)[0]
for _ in range(t):
    code = json.loads(line())
    need(isinstance(code, str) and 1 <= len(code) <= 2000, "a text of 1 to 2000 letters")
    body = ast.parse(code).body
    need(len(body) == 1 and isinstance(body[0], ast.FunctionDef), "one function")
    a = body[0].args
    need(not a.vararg and not a.kwarg and not a.posonlyargs and len(a.args) + len(a.kwonlyargs) <= 12, "arguments")
    need(all(x.annotation is None or x.annotation.id in ("str", "int", "float", "bool", "list") for x in a.args + a.kwonlyargs), "annotations")
    need(all(isinstance(d, ast.Constant) for d in a.defaults) and all(d is None or isinstance(d, ast.Constant) for d in a.kw_defaults), "defaults")

need(AT == len(DATA), "extra lines at the end")
