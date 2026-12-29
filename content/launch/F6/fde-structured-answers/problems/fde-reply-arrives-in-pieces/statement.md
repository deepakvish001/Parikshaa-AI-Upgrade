At the travel desk the agent sees the model's answer while it is being written. On a slow evening letters turn into `�`, and some words never appear. The model writes about several parts of the trip at once, and the network hands over the bytes in pieces.

The model sends **lines**. Each ends with one newline byte and is one of these:

- `{"part": "outward", "text": "Delhi to "}`: add this text to the part `outward`;
- `{"part": "outward", "end": true}`: this part is finished;
- an empty line: "I am still here". It means nothing.

The lines are UTF-8. The network cuts them **anywhere**: in the middle of a line, a word, or a letter. `₹` alone is three bytes, and they can come in two pieces. One piece can also bring many lines, or no byte at all.

**Write the class `LiveAnswer`.**

- `feed(piece)` gets the next piece as `bytes`. Return a dict: for each part whose text lines were **completed** by this piece, the text that these lines add, joined. A line is complete when its newline is there. If there is nothing to show, return `{}`.
- `close()` is called once, when the connection ends. Return `{"parts": ..., "unfinished": ...}`: the whole text of every part that a complete line has named, and the sorted list of the parts whose `end` line did not come. What is left without a newline is half a line: ignore it.
