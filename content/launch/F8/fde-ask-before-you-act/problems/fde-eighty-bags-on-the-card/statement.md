Let an agent's tool call run only if it is exactly the one a person said yes to, and only once per yes.

A grocer's buyer said yes to 80 bags of sugar. The agent sent an order for 800 bags with that yes: the program only checked that **a** yes was there.

**Write `gate(cards, calls)`.**

- `cards`: a dict from the number of a yes to what was on the card: `{"tool": ..., "args": {...}}`.
- `calls`: each has `yes` (such a number, or `None`), `tool` and `args`.

**Return a list with one dict for each call, in order.** The first rule that fits decides:

1. The number is `None` or is not in `cards`: `{"run": False, "why": "no yes"}`.
2. An earlier call has already run with this yes: `{"run": False, "why": "used"}`.
3. Something is not as on the card: `{"run": False, "why": "changed", "fields": [...]}`. The yes is **not** used up by this.
4. Otherwise `{"run": True}`, and the yes is used.

`fields` names, in any order, each argument that differs between card and call, or that only one of them has. When the tool differs, `"tool"` is in the list too.

Two values are the same only when they are the same JSON, type and content. The number `80` is not the text `"80"`, `1` is not `true`, and `null` is not a missing argument. In a text every letter and space counts. In a list the order counts; inside a dict it does not.
