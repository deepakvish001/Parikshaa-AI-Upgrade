A travel desk has a language model that fills in forms: "search trains", "book", "pay". The model sometimes forgets a box or writes nonsense in it. Before any tool runs, the desk must list what is wrong with the filled form.

`form` is a list of boxes. Each box is a dict with six keys:

- `name`: the box's name
- `type`: `int`, `number`, `text` or `flag`
- `must`: `True` if the box has to be filled
- `low` and `high`: the smallest and largest allowed value, both allowed themselves; `None` means no limit on that side
- `words`: the list of allowed texts, or `None` if any text will do

`call` is a dict from box names to values. Each box of the form gets **at most one** fault, the first that fits:

1. `missing`: the box must be filled and its name is not in `call`. A box that need not be filled may be absent.
2. `type`: the value has the wrong type. `int` is a whole number written without a decimal point, so `3.0` is wrong. `number` is a whole or a decimal number. `text` is a string. `flag` is `True` or `False`, and these two are **not** numbers. `None` fits no type.
3. `range`: a number is below `low` or above `high`.
4. `word`: a text is not in `words`. Capital letters matter.

A name in `call` that the form does not have gets the fault `unknown`.

**Write `check_form(form, call)`.** Return a list of pairs `(name, fault)`: first the form's boxes in the form's order, then the unknown names in the order of `call`. A good form gives an empty list.
