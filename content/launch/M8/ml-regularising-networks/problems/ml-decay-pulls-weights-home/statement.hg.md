Ek chhota model bus stop ki announcements ki awaaz saaf karta hai. Uske weights har hafte bade hote ja rahe hain, isliye lab chahti hai ki har training step unhe thoda 0 ki taraf bhi kheenche. Isi ko **weight decay** kehte hain.

Model mein kai parameter arrays hain. Har ek ka apne hi shape ka gradient `g` aur velocity `v` hai. Ek step har array `w` ke saath ye karta hai:

$$v_{new} = \beta \cdot v + g$$

$$w_{new} = w - \eta \cdot v_{new} - \eta \cdot \lambda \cdot w$$

Yahan $\eta$ learning rate `lr` hai, $\beta$ momentum `beta` hai aur $\lambda$ decay `decay` hai. Aakhri hissa khinchaav hai. Wo step se **pehle** wala weight leta hai, aur velocity mein kabhi nahi jaata.

Sirf **do dimensions** wale arrays (matrices) kheenche jaate hain, ek hi row ya column ho tab bhi. Ek dimension wale arrays (biases aur scales) ke liye aakhri hissa chhod diya jaata hai.

**`pull_step(params, velocities, grads, lr, beta, decay)` likho.** Pehle teen NumPy arrays ki lists hain, ek hi kram mein. Do lists return karo: naye parameters aur nayi velocities. Jo arrays mile unhe mat badalna.

Function ke aas paas ka program 0 velocities se shuru karta hai, use `steps` baar call karta hai, har baar **wahi** gradients dekar, aur ant mein parameters print karta hai.
