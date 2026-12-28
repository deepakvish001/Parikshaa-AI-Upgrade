A kirana chain in Surat wants to give a college its customer table without showing what each customer spent. So the spend $y_i$ is taken out, and a safe-looking number $e_i$ is put in its place: the average of the **other** customers of the same area, mixed with the average of all customers.

Let $n_c$ be the number of customers in area $c$, $S_c$ the sum of their spends, and $A$ the average spend of **all** $n$ customers, row $i$ included. For a customer $i$ of area $c$

$$e_i = \frac{S_c - y_i + m \cdot A}{n_c - 1 + m}$$

where $m \ge 1$ is a whole number. The college gets the areas, the numbers $e_i$ and $m$. It does not get $A$ or any sum.

Show the chain that this is not safe. **Write `read_back(area, shown, m)`**, where `area` is a 1-D integer array and `shown` the 1-D float array of the $e_i$. Return a float array with the spend of every customer, in the order of the rows.

Treat the spends as any real numbers. A spend **cannot be known** when two lists of spends that differ in this row would give exactly the same table; put `nan` there. Every other spend must be found, and no spend may be `nan` without need. Do not change the inputs.

The program around your function reads the cases and prints the results.
