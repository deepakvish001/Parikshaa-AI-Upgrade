Replace the person in each lab row with a code, the same code for the same person.

A pathology lab gives a medical college monthly lists for a blood sugar study, without names. Its desks write the same person in many ways.

**Write `study_rows(rows, study, seal)`.** A row may have `card`, `phone`, `name`, `month`, `test`, `value`, and others, such as `remark`, where a clerk may have written anything.

**Clean three fields first.** Missing or `None` counts as empty.

- `card`: English letters and digits only, letters made capital. `lp-204 17` becomes `LP20417`.
- `phone`: only the digits 0 to 9 and of those the last 10. With fewer than 10 it is empty.
- `name`: small letters, no blanks at the ends, one blank between words.

**Then find `who`.**

- **The row has a card:** `seal(study + "|card|" + card)`.
- **No card, but a phone and a name:** they are a **pair** `phone|name`. (A family often shares a phone, so a phone alone is not enough.) If rows **with** a card show this pair, all with the same card, use that card as above. If they show two or more different cards, or there are none, `who` is `seal(study + "|pair|" + phone + "|" + name)`.
- **Otherwise:** `None`.

`seal` is given: it makes a code with the lab's secret word, always the same for the same text. The study's name is inside, so two studies cannot join their lists.

**Return one new row for each row, in the same order, with exactly `who`, `month`, `test` and `value`.** No other field may go out.
