**Write `stand_alone(talk, gap, named)`: complete a student's short follow-up question from the chat before it.**

A student asks "What is the fee for re-evaluation?", then only "And for PhD?" The university's search got just those last words and brought the wrong rules.

- `talk`: messages in order, each with `who` (`"student"` or `"helper"`), `at` (the minute) and `text`. The last one is the student's new question.
- `gap`: a number of minutes.
- `named(text)` is given. It returns a dict of three lists, each name once, in the order of the text:
  - `rule`: such as `re-evaluation` or `guest stay`;
  - `group`: students, such as `phd` or `first year`;
  - `ask`: what is wanted, such as `fee` or `last date`.

Rules:

1. **Only the student's messages count.**
2. If more than `gap` minutes lie between one of them and the next, forget everything before the later one.
3. **Rules**: all rules of the latest message that names any.
4. **Group**: the last one in the latest message that names any, even if the rule changed since.
5. **Ask**: the last one in the latest message that names any, but never from a message **before** the one that gave the rules.

**Return `{"rules": rules, "group": group, "ask": ask}`**, with `None` for an unknown group or ask.

But if the new question names no rule itself, and the rules found are not exactly one, **return `{"choose": rules}`**: the helper must ask back. The list is empty when no rule is known.
