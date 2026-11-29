Meera's grandmother in Kochi has a new phone, and her grandchildren send her messages full of **shortcuts** like `gm` and `tc`. So Meera writes a small helper. It has a list of `k` shortcuts, each with its **full form**, for example `gm good-morning`.

Then a message comes in: one line of lowercase words with single spaces between them. The helper must print the message again, but every word that is **exactly** a shortcut is replaced by its full form.

A shortcut counts only as a **whole word**. The word `gmail` stays `gmail`, even though it starts with `gm`. A word that only looks close, like `brbb` for the shortcut `brb`, also stays as it is.

**Print the message with every shortcut word replaced by its full form.**

The words keep their order, and the output has single spaces between words, like the input. A full form has no spaces; it may have hyphens, like `take-care`. No two shortcuts are the same.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
