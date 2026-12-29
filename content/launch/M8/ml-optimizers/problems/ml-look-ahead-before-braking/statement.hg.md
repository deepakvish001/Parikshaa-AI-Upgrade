Linear model par Nesterov (look-ahead) momentum mein **galti dhoondho**.

Model ka jawab $Xw$ hai, loss ke saath

$$L(w) = \frac{1}{2n} \|Xw - y\|^2 \qquad \nabla L(w) = \frac{1}{n} X^\top (Xw - y)$$

**Push** $v$ zero se shuru hota hai. Har step mein purana push $\mu v$ tak fade hota hai. Slope us **jagah** napa jaata hai jahan sirf ye faded push weights ko le jaata. Learning rate $\eta$ ke saath:

$$v_{new} = \mu v - \eta \nabla L(\text{spot}) \qquad w_{new} = w + v_{new}$$

Loss aksar girta hai, lekin haath se: 1 step ke baad weights sahi, 2 ke baad nahi. $\mu = 0$ par bhi step 2 se galat.

**`train(X, y, w, lr, mu, steps)` theek karo.** `X` `(n, d)`, `y` `(n,)`, `w` mein `d` shuru ke weights, `lr` $\eta$ aur `mu` $\mu$ hai. `steps` steps ke baad weights, `(d,)`, return karo. Inputs ko mat badalna.
