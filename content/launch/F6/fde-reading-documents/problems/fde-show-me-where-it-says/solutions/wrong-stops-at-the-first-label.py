import json
import re


def find_fields(lines, labels):
    names = {name.lower(): field for field, some in labels.items() for name in some}

    def label(text):
        """The field and where the text after the colon begins (None without a colon)."""
        head, colon, rest = text.partition(":")
        if head.endswith(" ") and colon:
            head = head[:-1]
        field = names.get(head.lower())
        if field is None:
            return None
        return field, len(text) - len(rest.lstrip()) if colon else None

    rows = [[(m.start(), m.end()) for m in re.finditer(r"[^ ]+(?: [^ ]+)*", line)] for line in lines]
    found = dict.fromkeys(labels)

    def text(no, cell):
        return lines[no][cell[0]:cell[1]]

    for no, row in enumerate(rows):
        for k, (start, end) in enumerate(row):
            hit = label(text(no, (start, end)))
            if hit is None or found[hit[0]] is not None:
                continue
            field, after = hit
            if sum(1 for r in range(no + 1) for c in rows[r] if (r, c) < (no, (start, end)) and (label(text(r, c)) or [None])[0] == field):
                continue
            if after is not None and start + after < end:
                at, cell = no, (start + after, end)
            else:
                if after is not None:
                    at, near = no, row[k + 1:k + 2]
                else:
                    at = no + 1
                    near = [c for c in rows[at] if c[0] < end and start < c[1]] if at < len(rows) else []
                if not near or label(text(at, near[0])):
                    continue
                cell = near[0]
            found[field] = {"value": text(at, cell), "line": at, "start": cell[0], "end": cell[1]}
    return found


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(find_fields(case["lines"], case["labels"]), sort_keys=True))


main()
