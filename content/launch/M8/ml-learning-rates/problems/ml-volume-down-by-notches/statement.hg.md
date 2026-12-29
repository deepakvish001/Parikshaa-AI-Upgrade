Maange gaye steps par do learning rate decay schedules nikaalo.

**Step decay.** `marks` mein step numbers hain. Har mark se aage, wo step samet, rate `factor` se multiply hota hai:

$$\text{notched}(s) = \text{base} \cdot \text{factor}^{\,c(s)}$$

$c(s)$ un marks ki ginti hai jo zyada se zyada $s$ hain. Marks kisi bhi order mein aate hain; do baar likha mark do baar gina jaata hai.

**Exponential decay.** Rate har step thoda ghatta hai, taaki har `span` steps use `keep` se multiply karein:

$$\text{smooth}(s) = \text{base} \cdot \text{keep}^{\,s / \text{span}}$$

$s / \text{span}$ aam fraction hai, round nahi hota.

**`turned_down(base, marks, factor, keep, span, steps)` likho.** `marks` aur `steps` 1-D integer arrays hain, baaki numbers. `steps` jitne lambe do float arrays return karo: har maange step par step-decay rate aur smooth rate, usi order mein. Inputs ko mat badalna.

Step numbers `1000000000` tak jaate hain, to steps par ek ek karke mat chalo.
