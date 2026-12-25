At the school fee counter, parents type the amount into a box, and they type all sorts of things. The clerk's program sorts each text into one of four kinds.

**Write the function `readFee(text)`** that returns a string. Use these rules in this order:
1. if `text` is empty or only spaces, return `blank`;
2. let `n` be the number that unary `+` (the same as `Number`) makes of the whole text. If `n` is a whole number and `n` is `0` or more, return `ok ` followed by `n`;
3. otherwise let `m` be `parseInt(text, 10)`. If `m` is a number that is `0` or more, return `check ` followed by `m`;
4. otherwise return `reject`.

So `"12rs"` gives `check 12`, because only its start is a number. The program around your function is written for you.
