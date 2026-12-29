An answer cites notes behind each line. Check whether the cited notes support the line, find the smallest supporting set, and score the citations.

**Write `check_answer(weights, notes, lines, cites, need)`.**

- `weights`, shape `(v,)`: a whole-number weight for each word.
- `notes`, boolean, shape `(m, v)`: does note `i` contain word `w`?
- `lines`: list of integer arrays, the word ids of each line.
- `cites`: list of integer arrays, the different note ids cited behind each line, perhaps empty.

A line's weight is the sum over its **different** words. A set of notes **covers** a word if one of its notes contains it. The set **backs** the line if

$$100 \cdot \text{covered weight} \ge \text{need} \cdot \text{line weight}$$

A line of weight 0 is backed by every set, the empty one too.

For each line:

- `backed`: 1 if its cited notes together back it, else 0.
- `ids`: the **smallest set** of notes, chosen from **all** `m`, that backs it, as a rising list. Among sets of that size, at the first place where two lists differ, the smaller id wins. `None` if even all notes together do not back the line.

**Recall** = lines backed by their cited notes / all lines. **Precision** = **useful** citations / all citations, or 0 if there are none. A citation is useful if its line is backed by its cited notes, and either that note alone backs the line, or the other cited notes without it do not.

**Return** a list of `(backed, ids)` pairs, then precision, then recall. Do not change the inputs.
