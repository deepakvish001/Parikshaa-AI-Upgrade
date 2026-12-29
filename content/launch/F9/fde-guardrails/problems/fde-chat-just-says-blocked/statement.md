Choose the one helpful text that a member sees when the checks stop a chat message.

A health insurance company's chat answered a question about chest pain with `BLOCKED rule med_07, score 0.91`. People should be told something **useful**, and nothing about the rules.

**Write `tell_member(results, texts, lang, ref)`.**

- `results`: the checks of this message in the order they ran, dicts with `check` (its name), `verdict` and `note`. The verdict is `"pass"`, `"stop"`, or `"error"` when the check itself broke down. Never show the note.
- `texts`: `texts[name]` is a dict with `rank` and `say`, and `say` holds a text for each language. The names `other` and `busy` are always there.

1. If any check says `"stop"`, show **one** text: that of the stopped check with the **smallest** `rank`, on a tie the one that ran first. A stopped check not in `texts` uses the entry `other`, with its rank.
2. If none says `"stop"` but any says `"error"`, show the text of `busy`.
3. If all passed, or there were no checks, return `None`.

Take the text in the language `lang`. If it is not there or empty, take `"en"`, which is always there and never empty. Put `ref`, the number of this chat, in place of every `{ref}`. Change nothing else, not even other curly brackets.

**Return the finished text, or `None`** when the model's answer may be shown.
