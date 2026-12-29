Return the total bill for several kinds of cloth: the dot product of metres and rates.

`metres` holds the metres of each kind and `rates`, in the same order, the rupees per metre. A piece returned to the shop has **negative** metres, and its money comes off the bill.

A **vector** is a list of numbers in a fixed order. Multiply two vectors place by place and add the results: that is their **dot product**.

$$\text{bill} = m \cdot r = \sum_{i=1}^{n} m_i \, r_i$$

Here $m_i$ is the metres of cloth $i$, $r_i$ its rate and $n$ the number of kinds.

**Write `cloth_bill(metres, rates)`.** Both are 1-D float arrays of the same length.

**Return the bill as one number.** It can be negative when more goes back than comes in. Do not change the inputs. The surrounding program reads the cases and prints the results.
