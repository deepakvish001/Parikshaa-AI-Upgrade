Replace every link in a chat line with `<url>` and every emoji with `<emoji>`.

**Step 1, links.** Read left to right. A link starts wherever `http://`, `https://` or `www.` stands (any letter case, even mid word) and runs to the next space or end of text, smileys included. Then the marks `.` `,` `!` `?` at its **end** are given back to the text, one after another. If nothing is left after the starting part, it is no link and stays.

**Step 2, smileys**, in what is left. **Emoji points** (hex, ends included): `1F300` to `1F64F`, `1F680` to `1F6FF`, `1F900` to `1F9FF`, `2600` to `27BF`.

- A **unit** is one emoji point plus all `FE0F` and skin tone points (`1F3FB` to `1F3FF`) directly after it.
- A **smiley** is a unit, and while the next point is the joiner `200D` followed directly by another unit, those two belong to it.

Always take the longest smiley. Two side by side are two. A skin tone with no unit before it is an emoji point, starting its own unit. A stray `FE0F` or `200D` stays.

**Write `mask_chat(text)`.** Return the new text, the number of links and the number of smileys replaced.

In input and output, a character outside the plain keyboard is written as its code point in curly brackets, like `{1F602}`. The program converts, so `text` holds real characters.
