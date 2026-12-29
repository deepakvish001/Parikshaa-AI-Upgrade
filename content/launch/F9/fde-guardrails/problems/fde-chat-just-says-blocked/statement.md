A member of a health insurance company wrote at night: "Chest pain since dinner, is the ambulance covered?" Two checks stopped the message, and the chat showed: `BLOCKED rule med_07, score 0.91`. She closed the app. The company wants people to be told something **useful**, and nothing about our rules.

**Write `tell_member(results, texts, lang, ref)`.**

`results` are the checks of this message, in the order in which they ran. Each is a dict with `check` (its name), `verdict` and `note`. The verdict is `"pass"`, `"stop"`, or `"error"` when the check itself broke down. The note is for our team only: never show it.

`texts` says how each check speaks: `texts[name]` is a dict with `rank` and `say`, and `say` holds a text for each language. Two names are always there: `other` and `busy`.

1. If at least one check says `"stop"`, **one** text is shown: that of the stopped check with the **smallest** `rank`; if ranks are equal, of the one that ran first. A stopped check that has no entry in `texts` uses the entry `other`, with the rank of `other`.
2. If none says `"stop"` but at least one says `"error"`, show the text of `busy`. We never show an answer that was not checked.
3. If all passed, or there were no checks, return `None`: the model's answer may be shown.

Take the text in the member's language `lang`. If `say` has no such language, or its text is empty, take `"en"`, which is always there and never empty. Put `ref`, the number of this chat, in place of every `{ref}` in the text. Change nothing else, even if the text holds other curly brackets.
