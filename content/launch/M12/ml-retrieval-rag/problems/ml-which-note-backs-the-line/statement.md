A college library's question helper writes an answer line by line and puts note numbers behind each line. The librarian wants to know if those notes really carry the line.

Every word of the language has a **weight**, a whole number; common words like "the" have weight 0. The weight of a line is the sum over its **different** words: a word that stands twice counts once. A set of notes **covers** a word of the line if at least one note of the set contains it. The set **backs** the line if the covered words hold at least `need` percent of the line's weight:

$$100 \cdot \text{covered weight} \ge \text{need} \cdot \text{line weight}$$

A line of weight 0 is backed by every set, the empty one too.

For each line find two things.

- **Is it backed by its cited notes together?** The answer is 1 or 0.
- **The smallest set of notes that backs it**, chosen from **all** `m` notes. If several sets of that size do, take the one whose rising list of ids comes first: at the first place where two lists differ, the smaller id wins. If even all notes together do not back the line, there is no such set.

Then judge the citations of the whole answer.

- **Recall** is the number of lines backed by their cited notes, divided by the number of lines.
- **Precision** is the number of **useful** citations divided by the number of all citations, or 0 if there are none. A citation of a note is useful if its line is backed by its cited notes, and either this note alone backs the line, or the other cited notes without it do not.

**Write `check_answer(weights, notes, lines, cites, need)`.** `weights` has shape `(v,)`. `notes` is a boolean array of shape `(m, v)`: does note `i` contain word `w`? `lines` is a list of integer arrays with the word ids of each line, and `cites` a list of integer arrays with the different note ids cited behind each line, perhaps empty. Return three things: a list with one pair for each line, `(backed, ids)`, where `ids` is the rising list or `None` if there is no set; the precision; the recall. Do not change the inputs.

The program around your function reads the cases and prints the results.
