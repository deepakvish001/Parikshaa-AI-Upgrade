A tuition centre wants to learn from its chat group. Each link is different and hardly comes twice, and one smiley may be stored as five characters. So every link becomes the word `<url>` and every smiley the word `<emoji>`.

**Step 1, links.** Read from left to right. A link starts wherever `http://`, `https://` or `www.` stands, in capital or small letters, also in the middle of a word. It runs up to the next space or the end of the text, whatever stands there, even a smiley. Then the marks `.` `,` `!` `?` at its **end** are given back to the text, one after another. If nothing is left after the starting part, it is no link and stays as it was.

**Step 2, smileys**, in the text that is left. These code points (hexadecimal, both ends included) are **emoji points**: `1F300` to `1F64F`, `1F680` to `1F6FF`, `1F900` to `1F9FF`, `2600` to `27BF`.

- A **unit** is one emoji point and all the `FE0F` and skin tone points (`1F3FB` to `1F3FF`) that follow it directly.
- A **smiley** is a unit, and as long as the next point is the joiner `200D` with another unit right after it, these two belong to it too.

Always take the longest smiley. Two smileys side by side are two. A skin tone with no unit before it is an emoji point itself, so it starts its own unit. An `FE0F` or `200D` that belongs to no smiley stays in the text.

**Write `mask_chat(text)`.** Return three things: the new text, the number of links and the number of smileys replaced.

In the input and output a character outside the plain keyboard is written as its code point in curly brackets, like `{1F602}`. The program around your function turns it into the real character and back, so `text` holds real characters.
