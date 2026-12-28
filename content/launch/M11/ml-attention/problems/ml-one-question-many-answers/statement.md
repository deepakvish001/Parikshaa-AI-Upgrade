In a class discussion one listener has a question, and `n` speakers have something to say. The listener does not pick one speaker. She takes a **mix** of all of them, with more of those who fit her question.

Three words are new here:

- the **query** `q` is a list of `d` numbers that says what the listener looks for;
- the **key** of a speaker, also `d` numbers, says what that speaker talks about;
- the **value** of a speaker, `m` numbers, is what the listener takes home from that speaker.

First each speaker gets a **score**, the dot product of the query and the key (multiply number by number and add):

$$s_i = \sum_{j=1}^{d} q_j \cdot K_{ij}$$

Softmax turns the scores into weights that are positive and add to 1, and the weights mix the values:

$$w_i = \frac{\exp(s_i)}{\sum_{k=1}^{n} \exp(s_k)} \qquad out = \sum_{i=1}^{n} w_i \cdot V_i$$

**Write `one_answer(q, K, V)`.** `q` has shape `(d,)`, `K` has shape `(n, d)` and `V` has shape `(n, m)`, all of type float64; row `i` of `K` and row `i` of `V` belong to speaker `i`. Return two arrays: the weights, shape `(n,)`, and the mix, shape `(m,)`. The scores are not divided by anything. They can be as large as a million or as low as minus a million, and the answer must still be right. Do not change the inputs.

The program around your function reads the cases and prints the results.
