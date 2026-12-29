Multiply the Jacobians of `L` layers and count the multiplications for both orders of doing it.

Near one input, when the input of layer $i$ moves by a tiny vector $u$, its output moves by

$$v = s_i \odot (W_i u)$$

$W_i$ has one row per output and one column per input, $s_i$ one slope per output, and $\odot$ is number by number. Layer $i$ feeds layer $i + 1$. The network's Jacobian $J$ has one row per final output and one column per first input. It is the matrix product of the layer Jacobians, built in one of two ways:

- **from the output side:** start with the last layer and join earlier layers one by one, back to layer 1;
- **from the input side:** start with layer 1 and join later layers one by one, up to layer $L$.

A $p \times q$ table times a $q \times r$ table costs $p \cdot q \cdot r$ multiplications. Making a layer's own Jacobian is free.

**Write `chain_and_bills(weights, slopes)`.** Both are lists of $L$ arrays, layer 1 first: `weights[i]` has shape `(outputs, inputs)`, `slopes[i]` `(outputs,)`.

**Return three things: $J$, the output-side cost and the input-side cost.** With one layer both costs are 0. Do not change the inputs.
