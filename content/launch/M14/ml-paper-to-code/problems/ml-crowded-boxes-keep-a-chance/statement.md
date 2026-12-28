Below is the method section of a short paper that compares three ways to clean up a detector's boxes. **Build all three and the score table that compares them.**

### Setup

For every image the detector gives $n$ boxes, and for every box one score for each of $C$ classes. A box is four whole numbers `x1 y1 x2 y2`, the first and the last pixel column and row that belong to it. So its width is $x_2 - x_1 + 1$, its height is $y_2 - y_1 + 1$, and its area is their product. The overlap of two boxes is the area they share divided by the area they cover together:

$$o(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

### Method

Cleaning runs for each image and each class alone, always on all $n$ boxes with the scores of that class. First drop the boxes whose score is below `floor`. Then repeat until no box is left:

1. Pick the box with the highest score **at this moment**. With equal scores the smaller row number wins. It is a detection with this score.
2. Multiply the score of every box still waiting by $f(o)$, where $o$ is its overlap with the box just picked.
3. Drop the waiting boxes whose score is now below `floor`.

The three methods differ only in $f$. The number `value` is an overlap limit for the first two and a width for the third:

- `hard`: $f(o) = 0$ if $o \ge \text{value}$, otherwise 1.
- `linear`: $f(o) = 1 - o$ if $o \ge \text{value}$, otherwise 1.
- `gauss`: $f(o) = \exp(-o^2 / \text{value})$ for every box.

### What is reported

The **average precision** of a class at a match limit $\tau$ is computed over all images together:

1. Put the detections of the class from all images in one list, highest score first. With equal scores the smaller image number comes first, then the smaller row number.
2. Go down the list. A detection looks at the true boxes of its class in its own image that are **not taken yet**, and finds the one with the largest overlap (equal overlaps: the smaller truth number). If that overlap is at least $\tau$, the detection is a hit and the true box is taken. Otherwise it is a miss.
3. After $r$ detections the precision $p_r$ is the number of hits so far divided by $r$. With $G$ true boxes of the class in all images,

$$\text{AP} = \frac{1}{G} \sum_{r \text{ is a hit}} \ \max_{r' \ge r} p_{r'}$$

Classes without any true box are left out. For each $\tau$ the table shows the mean of AP over the other classes.

**Write three functions:**

- `overlaps(A, B)`: shapes `(a, 4)` and `(b, 4)`, return the table of shape `(a, b)`.
- `soft_nms(boxes, scores, method, value, floor)`: one image and one class, `scores` has shape `(n,)`. Return the picked row numbers in the order of picking and their scores.
- `average_precision(found, truths, tau)`: one class. `found` is a list with a pair `(boxes, scores)` for each image, the picked boxes in the order of picking; `truths` is a list with an array of shape `(g, 4)` for each image, where `g` can be 0. Return the AP.

Do not change the inputs. The program around your functions reads the cases and prints the results.
