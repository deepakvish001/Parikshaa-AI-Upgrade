A team trains a linear model on `n` rows. The model's answers are $Xw$, and its loss is

$$L(w) = \frac{1}{2n} \|Xw - y\|^2 \qquad \nabla L(w) = \frac{1}{n} X^\top (Xw - y)$$

The weights are moved by a **push** $v$ that starts at zero. In every step the old push first fades to $\mu v$. This faded push will move the weights whatever the slope says. So the slope is measured at the **spot** where the faded push alone would bring the weights. With $\eta$ as the learning rate:

$$v_{new} = \mu v - \eta \nabla L(\text{spot}) \qquad w_{new} = w + v_{new}$$

The program in the editor runs, and its loss often falls. But a hand check shows: after 1 step its weights are right, after 2 steps they are not. With $\mu = 0$ it is still wrong from step 2 on.

**Find the mistake and repair `train(X, y, w, lr, mu, steps)`.** `X` has shape `(n, d)`, `y` has shape `(n,)`, `w` holds the `d` starting weights, `lr` is $\eta$ and `mu` is $\mu$. Return the weights, shape `(d,)`, after `steps` steps. Do not change the inputs.
