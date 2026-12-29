Farida runs the buying at a wholesale grocer. The purchase agent shows her a card, "80 bags of sugar, Kisan Sugar, pay on delivery", and she taps yes. The agent then talked to the mill for a while and sent an order for 800 bags, with her yes on it. The program had only checked that **a** yes was there.

A yes is for exactly the call on the card, and for one use.

**Write `gate(cards, calls)`.** `cards` is a dict from the number of a yes to what was on the card: `{"tool": ..., "args": {...}}`. Each call has `yes` (such a number, or `None`), `tool` and `args`. Go through the calls in order and return a list with one dict for each. The first rule that fits decides:

1. The number is `None` or is not in `cards`: `{"run": False, "why": "no yes"}`.
2. An earlier call has already run with this yes: `{"run": False, "why": "used"}`.
3. Something is not as on the card: `{"run": False, "why": "changed", "fields": [...]}`. The yes is **not** used up by this.
4. Otherwise `{"run": True}`, and the yes is used.

`fields` names, in any order, each argument that is not the same in the card and in the call, or that only one of them has. When the tool is another one, `"tool"` is in the list too.

Two values are the same only when they are the same JSON: the same type and the same content. The number `80` is not the text `"80"`, `1` is not `true`, and `null` is not the same as a missing argument. In a text every letter and space counts. In a list the order counts; inside a dict it does not.
