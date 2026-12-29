## Problem

**Make the card that the model reads from the function that really runs.**

```text
Input
1
"def book_room(guest: str, nights: int, bed: str = \"twin\"):\n \"\"\"Book a room for a guest.\"\"\"\n return None\n"

Output
{"description": "Book a room for a guest.", "name": "book_room", "parameters": {"bed": {"default": "twin", "type": "string"}, "guest": {"type": "string"}, "nights": {"type": "integer"}}, "required": ["guest", "nights"]}
```

`guest` and `nights` have no default and are required. `bed` is shown with its default `"twin"`.

## Understand The Problem

- The docstring now has a second reader, the model. The first paragraph is for it, the rest for your colleagues.
- An argument with a default is one that the model may leave out, also when the default is `None`.
- A hidden argument protects you: if the model could write `_staff`, any guest could act as the manager.

> **Note:** Real cards also say what each argument means. Many teams write that in the docstring or beside the annotation, still in the same place as the code.

## Coming Up With The Solution

### Example 1: a tool that orders a cab

The code is `order_cab(place: str, _guest: str, seats: int = 0)`. Its docstring has the note "Uses the old phone list" below an empty line. The card has `place`, required, and `seats` with the default 0. `_guest` and the note are not in it.

**Why this example?** It has a default that is false in Python and two things that the model must not see.

### Brute force

Read the code as text or as a tree and pick the parts out of it. This works, but you repeat what Python already did when it made the function.

### Optimal

Walk over the signature once. Skip names with an underscore in front, translate the annotation, and compare the default with `inspect.Parameter.empty`. For the description, collect the words of the docstring until the first empty line.

## Writing The Solution

Read the input, call `describe`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(length of the docstring + number of arguments) and the extra space is O(number of arguments).

Common mistake: Writing `if p.default:` to ask whether there is a default. Then `None`, `0` and `False` count as "no default", and the model must ask the guest for things that the hotel does not need.

**One place for the truth, and the model reads from it.**
