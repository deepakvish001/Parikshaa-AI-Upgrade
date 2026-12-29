**Find the mistake** in Nesterov (look-ahead) momentum on a linear model.

The model answers $Xw$, with loss

$$L(w) = \frac{1}{2n} \|Xw - y\|^2 \qquad \nabla L(w) = \frac{1}{n} X^\top (Xw - y)$$

The **push** $v$ starts at zero. In every step the old push fades to $\mu v$. The slope is measured at the **spot** where this faded push alone would bring the weights. With learning rate $\eta$:

$$v_{new} = \mu v - \eta \nabla L(\text{spot}) \qquad w_{new} = w + v_{new}$$

The loss often falls, but by hand: after 1 step the weights are right, after 2 they are not. With $\mu = 0$ it is still wrong from step 2 on.

**Repair `train(X, y, w, lr, mu, steps)`.** `X` is `(n, d)`, `y` `(n,)`, `w` holds `d` starting weights, `lr` is $\eta$, `mu` is $\mu$. Return the weights, `(d,)`, after `steps` steps. Do not change the inputs.
