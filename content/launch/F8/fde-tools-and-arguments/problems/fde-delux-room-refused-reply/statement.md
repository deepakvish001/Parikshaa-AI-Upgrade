A guest asked for a "delux" room. The booking tool refused, and the helper told the model only `Error 400`. The model sent the same call eleven times. In another chat the whole text of a program error, with the name of the hotel's server in it, was read out to a guest.

**Write `run_for_model(tool, args, log)`.** Call `tool(args)` once and return a dict that the model can use.

- **It works.** Return `{"ok": True, "result": what it gave}`.
- **It raises `BadInput`.** The error `e` has `e.field` and `e.allowed`, a list with at least one text. Return `{"ok": False, "next": "fix", "message": ...}`. The message has two sentences with a space between them:
  - `room_type was "delux".` with the value from `args` as JSON (`json.dumps(value, ensure_ascii=False)`), or `room_type is missing.` if `args` does not have the field;
  - `Use one of: single, twin.` with the allowed texts in the given order. If there are more than 5, only the first 5 are named, and then how many are left: `Use one of: a, b, c, d, e and 3 more.`
- **It raises `Busy`.** Return `{"ok": False, "next": "repeat", "message": "The hotel system is busy. Make the same call once more."}`
- **It raises any other exception.** Its text is for your team, not for the model: append `str(error)` to the list `log`. Return `{"ok": False, "next": "stop", "message": "This tool does not work now. Offer the guest the front desk."}`

Only this last case writes to `log`. `BadInput` and `Busy` are given in the program.
