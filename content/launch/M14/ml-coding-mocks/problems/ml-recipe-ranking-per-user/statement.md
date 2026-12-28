**Interviewer:** "A recipe app gives every row (one person, one recipe) a **score**: how likely the person is to open the recipe. Later we know the `label`: 1 when it was opened, 0 when not. I want to know how well the scores put opened rows above the others."

Take any opened row and any row that was not opened. The pair is worth 1 if the opened row has the higher score, 0.5 if the two scores are equal, and 0 otherwise. The **order quality** of a set of rows is the mean worth over all such pairs:

$$A = \frac{\text{sum of the worth of all pairs}}{P \cdot N}$$

where $P$ is the number of opened rows and $N$ the number of the others.

"Now my follow-up. The app only ever orders the recipes of **one** person. So also compute $A_u$ for each person $u$ from that person's rows alone, and join them, weighted by the number of rows $n_u$ of the person:"

$$G = \frac{\sum_u n_u A_u}{\sum_u n_u}$$

- A person whose rows are all 1 or all 0 has no pair. Leave that person out of **both** sums.
- If all rows together have only one label, the first answer is `-1`.
- If no person has a pair, the second answer is `-1`.

**Write `order_quality(score, label, person)`.** All three are 1-D arrays of length `n`; `person` holds whole numbers in any order, with gaps. Return $A$ over all rows and then $G$. Do not change the inputs. There can be 50,000 rows and thousands of persons.

The program around your function reads the cases and prints the results.
