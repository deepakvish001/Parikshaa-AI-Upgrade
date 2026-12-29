**Change the class `Club` so that a new rule can be added once and holds at all three sign-up desks.**

The starter works, but each desk has its own copy of the same checks. It has no place for a new rule.

- `Club()` starts with no members and no added rules.
- `player(name, age)`: the desk's own check refuses an `age` below 12 with `young`.
- `coach(name, years)`: the desk's own check refuses fewer than 2 `years` of work with `fresh`.
- `guest(name, days)`: the desk's own check refuses more than 7 `days` with `long`.
- `addRule(rule)` is new. From now on this rule is asked at every desk.
- `members()` returns the names in the order of joining.

Every desk returns one word. It checks in this order, and the first check that refuses gives the word:

1. A name with fewer than 3 characters: `short`.
2. A name that is already a member, from any desk: `taken`.
3. The added rules, in the order of adding.
4. The desk's own check.

If nothing refuses, the name becomes a member and the desk returns `ok`. A new rule never removes a member.

The interface `Rule` is given. Its method `refuse(name)` returns the word of refusal, or an empty text when the name is fine. The program around your class has its own rules and hands them in.

In Python the method is `add_rule`.
