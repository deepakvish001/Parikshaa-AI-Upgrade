import json
import re

PRIVATE = {"name", "phone", "email", "pan", "token", "key"}


def safe_copy(request):
    # TODO: nothing private may leave this function
    return dict(request)


def main():
    for _ in range(int(input())):
        print(json.dumps(safe_copy(json.loads(input())), sort_keys=True))


main()
