import json


def note_for(hall_id, halls, usual, order):
    # TODO: the hall's own word first, then the usual one
    return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        note = note_for(case["hall_id"], case["halls"], case["usual"], case["order"])
        print(json.dumps(None if note is None else note.split("\n")))


main()
