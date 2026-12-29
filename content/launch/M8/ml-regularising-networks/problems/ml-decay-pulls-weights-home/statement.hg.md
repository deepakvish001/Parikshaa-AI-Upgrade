Momentum ke saath ek SGD step karo, matrix weights ko thoda 0 ki taraf kheenchte hue (**weight decay**).

Har parameter array `w` ka usi shape ka gradient `g` aur velocity `v` hai. Ek step:

$$v_{new} = \beta \cdot v + g$$

$$w_{new} = w - \eta \cdot v_{new} - \eta \cdot \lambda \cdot w$$

$\eta$ `lr` hai, $\beta$ `beta`, $\lambda$ `decay`. Aakhri hissa step se **pehle** wala weight use karta hai aur velocity mein kabhi nahi jaata.

Sirf **do-dimensional** arrays (matrices) par decay lagta hai, chahe ek hi row ya column ho. Ek-dimensional arrays (biases aur scales) ke liye aakhri hissa chhod do.

**`pull_step(params, velocities, grads, lr, beta, decay)` likho.** Pehle teen same order mein NumPy arrays ki lists hain. Do lists return karo: naye parameters aur nayi velocities. Jo arrays milein unhe mat badalna.

Program velocities 0 se shuru karta hai, ise `steps` baar **same** gradients ke saath call karta hai, aur aakhri parameters print karta hai.
