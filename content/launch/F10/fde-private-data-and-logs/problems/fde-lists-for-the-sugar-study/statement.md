A medical college studies blood sugar over the years. A pathology lab gives it its monthly lists, but no names. The doctors must still see that two tests belong to the **same person**, so each person gets a code. The lab's desks write the same person in many ways.

**Write `study_rows(rows, study, seal)`.** A row may have `card`, `phone`, `name`, `month`, `test`, `value`, and other fields, such as `remark`, where a clerk may have written anything.

**Who is it?** Clean the three fields first; a field that is missing or `None` counts as empty.

- `card`: English letters and digits only, letters made capital. `lp-204 17` becomes `LP20417`.
- `phone`: the digits 0 to 9 only, and of those the last 10. With fewer than 10 digits it is empty.
- `name`: small letters, no blanks at the ends, one blank between words.

A row with a card belongs to that card. A row without a card, but with both a phone and a name, has a **pair** `phone|name`. One phone often serves a whole family, so a phone alone is not enough.

- If rows **with** a card show this pair, and all of them with the same card, the row belongs to that card.
- If the pair is seen with two or more different cards, or with none, the row belongs to the pair itself.

A row with no card and no pair belongs to nobody we can name.

**What goes out?** One new row for each row, in the same order, with exactly `who`, `month`, `test` and `value`. No other field may go out. `who` is

- `seal(study + "|card|" + card)`, or
- `seal(study + "|pair|" + phone + "|" + name)`, or
- `None` for nobody.

`seal` is given: it turns a text into a code with the lab's secret word, always the same code for the same text. Because the study's name is inside, two studies cannot join their lists.
