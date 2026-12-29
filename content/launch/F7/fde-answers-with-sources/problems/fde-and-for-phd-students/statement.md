Students of Sarvodaya University do not write one full question. They write: "What is the fee for re-evaluation?", and then: "And for PhD?" The search got only the words "And for PhD?" and brought the PhD admission rules. The helper answered with an admission fee.

Before the search, the last message must be made complete from the talk before it. The program gives you `named(text)`. It returns a dict with three lists, each name once, in the order in which they stand in the text:

- `rule`: the rules it names, such as `re-evaluation` or `guest stay`;
- `group`: the students it names, such as `phd` or `first year`;
- `ask`: what is wanted, such as `fee` or `last date`.

**Write `stand_alone(talk, gap, named)`.** `talk` is a list of messages in order, each with `who` (`"student"` or `"helper"`), `at` (the minute) and `text`. The last one is the student's new question. Use these rules:

1. **Only the student's messages count.** The helper's answers name many rules in passing.
2. If more than `gap` minutes lie between two student messages that follow each other, everything before the later one is forgotten.
3. **Rules** come from the latest message that names any; all rules of that message count.
4. **The group** comes from the latest message that names one. It stays when the rule changes: a PhD student stays a PhD student. If a message names several, take the last of them.
5. **The ask** comes from the latest message that names one, but never from a message **before** the one that gave the rules: that ask was about another rule. If a message names several, take the last.

Return `{"rules": rules, "group": group, "ask": ask}`, with `None` for a group or an ask that is not known. But if the new question names no rule itself, and the rules found are not exactly one, the helper must ask back: return `{"choose": rules}`, an empty list when no rule is known.
