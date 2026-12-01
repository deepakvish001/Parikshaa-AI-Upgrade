You must turn a list of strings into 1 string, send it, and get the exact list back on the other side. The first idea is to join with a separator, like a comma. It breaks as soon as a string holds a comma: "dal, roti" comes back as 2 pieces. An empty string also gets lost easily. Picking a rarer separator only moves the problem; some day the data holds that character too.

**The length prefix.** Write each string as its length, a `#`, then the string itself:

| the list | the encoding |
|---|---|
| `chai` | `4#chai` |
| (empty) | `0#` |
| `a#b` | `3#a#b` |
| `12#` | `3#12#` |

**To decode**, start at index 0. Read digits up to the first `#`: that is the length. Skip the `#`. Take exactly that many characters, **whatever they are**, even `#` or digits. Then the next length starts right after them. The decoder never searches the data for a separator, so the data can hold anything.

Why does the first `#` after a length always end the length? Because the decoder reads a length only at the start of an entry, and a length is made of digits only. The `#` inside "a#b" is never read as a marker: the decoder has already counted 3 characters to take.

**Cost:** encoding and decoding are both O(total length). The prefix adds at most 8 characters per string (7 digits and the `#`) for strings up to 10^6 long.

**Worked example 2.** A waiter in a Chennai canteen sends 5 order notes to the kitchen: `chai`, an empty note, `a#b`, `12#` and `dal, roti`. The program prints the encoding, decodes it, and checks that the list came back the same. Then it joins the same notes with commas and splits them again: 6 pieces come back, not 5, and "dal, roti" is cut in 2.

Notice that the split keeps empty pieces. The empty note between `chai` and `a#b` survives a comma split only because the split was written by hand. Java's `split(",")` drops empty pieces at the end of the text, which is one more way the naive method loses data.

> **Note:** Some interviewers ask for an escape character instead: write `#` as `##`. That also works, but the length prefix is simpler to get right and to explain.
