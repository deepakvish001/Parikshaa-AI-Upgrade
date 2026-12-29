import json


def read_error(status, body):
    def usable(text):
        return isinstance(text, str) and text.strip() != ""

    try:
        answer = json.loads(body)
    except ValueError:
        answer = None
    if not isinstance(answer, dict):
        answer = {}

    error, errors = answer.get("error"), answer.get("errors")
    code = message = None
    if isinstance(error, dict):
        code, message = error.get("code"), error.get("message")
    elif isinstance(errors, list) and errors:
        code = "CHECK_FIELDS"
        message = "; ".join(f"{e['field']}: {e['reason']}" for e in errors)
    elif usable(error):
        message = error
    elif answer.get("ok") is False:
        code, message = "REFUSED", answer.get("reason")
    elif 200 <= status <= 299 and "error" not in answer and "errors" not in answer:
        return None
    return {
        "code": code if usable(code) else f"HTTP_{status}",
        "message": message if usable(message) else "no message given",
        "again": status in (429, 502, 503, 504),
    }


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(read_error(case["status"], case["body"]), sort_keys=True))


main()
