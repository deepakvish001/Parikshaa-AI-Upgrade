A school sends each student card to the head office as **JSON text**. Some values do not survive the trip, and the clerk wants to know which.

**Write the function `sendCard(card)`.** `card` is a plain object. Return an object with four fields:

- `text`: the card as JSON text, made by `JSON.stringify` with no spaces.
- `dropped`: an array of the card's keys that are missing after reading `text` back.
- `nulled`: an array of the keys whose value was **not** `null` in the card but is `null` after reading back.
- `holes`: how many items **inside the card's arrays** were not `null` before and are `null` after reading back.

Both arrays of keys follow the order of the card's keys. A value may be a number (also `NaN` or `Infinity`), a string, a boolean, `null`, `undefined`, a function, or an array of such values without further arrays. The program builds the card and prints your answer.
