import json


def note_for(hall_id, halls, usual, order):
    if hall_id not in halls:
        return None
    own = halls[hall_id]
    lines, unknown = [f"You answer for {own['name']}."], []
    for fact in order:
        value = own[fact] if fact in own else usual.get(fact)
        if value is None:
            if fact in own:
                unknown.append(fact)
        elif value is True or value is False:
            lines.append(f"- {fact}: {'yes' if value else 'no'}")
        else:
            lines.append(f"- {fact}: {value}")
    if unknown:
        lines.append(f"Not known: {', '.join(unknown)}. Say that the office will call.")
    return "\n".join(lines)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        note = note_for(case["hall_id"], case["halls"], case["usual"], case["order"])
        print(json.dumps(None if note is None else note.split("\n")))


main()
