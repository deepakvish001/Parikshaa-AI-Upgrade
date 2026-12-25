The mess counter shows one line for every token. The token number always has **at least four digits**, with zeros in front when needed. The name was typed in a hurry and may have spaces before and after it. Every roti ordered is drawn as one letter `o`.

**Write the function `tokenLine(token, name, rotis)`.** `token` and `rotis` are numbers, `name` is a string. It returns `#`, the token in at least four digits, a space, the name without the outer spaces, a space, and `rotis` letters `o`. If `rotis` is `0`, write `-` in place of the letters.

A token with five digits is shown in full. Spaces inside the name stay as they are. The program around your function reads the orders and prints what you return.
