**Interviewer:** "A saree shop finds similar sarees by photo. Each photo is a short vector of whole numbers. Comparing a question with every saree got too slow, so we put the sarees on shelves and open only the shelves near the question. Sarees come and go all day. I also want to know what we miss by not looking everywhere."

Each shelf has a fixed centre. All distances are **squared** distances:

$$D(a, b) = \sum_{j=1}^{d} (a_j - b_j)^2$$

**Write the class `Shelves`** with these methods.

- `Shelves(centres)`: `centres` has shape `(c, d)`; shelf `i` has the centre in row `i`. All shelves are empty.
- `add(number, vector)`: put the saree on the shelf with the nearest centre, on a tie the smallest shelf. If a saree with this `number` is already there, the new vector replaces the old one, also when it belongs to another shelf.
- `remove(number)`: take the saree away. If it is not there, do nothing.
- `search(question, k, probe)`: open the `probe` shelves whose centres are nearest to the question, on a tie the smaller shelf first. An empty shelf counts as an opened one. Return two things: the list of numbers of the `k` nearest sarees on the opened shelves, and how many distances were needed. That count is `c` for the centres plus one for every saree on the opened shelves.
- `recall(question, k, probe)`: let $E$ be the `k` nearest sarees of the whole shop and $S$ the answer of `search`. Return

$$\text{recall} = \frac{|E \cap S|}{|E|}$$

Sarees are ordered by distance, on a tie the smaller number first. If fewer than `k` sarees are there, take all of them, in $E$ and in $S$. If the shop is empty, the recall is 1. Do not change the inputs.
