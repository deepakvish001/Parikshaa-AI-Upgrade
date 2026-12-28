A network passes a vector through $L$ layers, one after another. We look at it near one input. When the input of layer $i$ moves by a tiny vector $u$, its output moves by

$$v = s_i \odot (W_i u)$$

$W_i$ is the weight table of the layer, with one row per output and one column per input. $s_i$ holds one slope per output, and $\odot$ means multiply number by number. The output of layer $i$ is the input of layer $i + 1$.

The **Jacobian** $J$ of the whole network has one row per final output and one column per first input. Entry $J_{rc}$ tells how fast output $r$ moves when input $c$ moves.

Every layer has its own Jacobian. The network's $J$ is their matrix product, and the product can be worked out in two ways:

- **from the output side:** start with the last layer's Jacobian and join the earlier layers to it one by one, back to layer 1;
- **from the input side:** start with layer 1's Jacobian and join the later layers to it one by one, up to layer $L$.

Multiplying a table of $p$ rows and $q$ columns by one of $q$ rows and $r$ columns costs $p \cdot q \cdot r$ multiplications. Making a layer's own Jacobian is free, and so is starting with one.

**Write `chain_and_bills(weights, slopes)`.** Both are lists of $L$ arrays, layer 1 first: `weights[i]` has shape `(outputs, inputs)` and `slopes[i]` has shape `(outputs,)`. Return three things: $J$, the cost from the output side, and the cost from the input side. With one layer both costs are 0. Do not change the inputs.
