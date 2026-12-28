A tailor buys several kinds of cloth. One list holds the **metres** of each kind and another list, in the same order, holds the **rate** of each kind in rupees per metre. A piece that goes back to the shop has **negative** metres, and its money comes off the bill.

A list of numbers in a fixed order is called a **vector**. Multiply the two vectors place by place and add up the results. This single number is their **dot product**, and here it is the bill:

$$\text{bill} = m \cdot r = \sum_{i=1}^{n} m_i \, r_i$$

Here $m_i$ is the metres of cloth number $i$, $r_i$ is its rate, and $n$ is the number of kinds.

**Write `cloth_bill(metres, rates)`.** Both are 1-D float arrays of the same length. Return the bill as one number. It can be negative when more goes back than comes in. Do not change the inputs.

The program around your function reads the cases and prints the results.
