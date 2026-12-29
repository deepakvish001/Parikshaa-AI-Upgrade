Put a model's streamed answer together from pieces of bytes, and show new text as soon as its line is complete.

At a travel desk the agent sees the answer while it is being written. On a slow evening letters turn into `�`, and some words never appear.

The model sends **lines** in UTF-8. Each ends with one newline byte and is one of these:

- `{"part": "outward", "text": "Delhi to "}`: add this text to the part `outward`;
- `{"part": "outward", "end": true}`: this part is finished;
- an empty line: it means nothing.

The network cuts them **anywhere**: in the middle of a line, a word, or a letter (`₹` alone is three bytes). One piece can also bring many lines, or no byte at all.

**Write the class `LiveAnswer`.**

- `feed(piece)` gets the next piece as `bytes`. A line is complete when its newline is there. **Return a dict**: for each part whose text lines were **completed** by this piece, the text that these lines add, joined, even if it is empty (`""`). If no text line was completed, return `{}`.
- `close()` is called once, when the connection ends. What is left without a newline is half a line: ignore it. **Return `{"parts": ..., "unfinished": ...}`**: the whole text of every part that a complete line has named, and the sorted list of the parts whose `end` line did not come.
