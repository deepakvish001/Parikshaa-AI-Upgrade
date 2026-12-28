Learning rate training ke ek step ka size hai. Ek volume knob socho: shaam ki shuruaat mein tez, baad mein dheema. Usi `base` se use kam karne ke do tareeke hain.

**Notch se.** List `marks` mein step numbers hain. Har mark se aage, us mark ka apna step bhi shaamil, rate `factor` se multiply hota hai:

$$\text{notched}(s) = \text{base} \cdot \text{factor}^{\,c(s)}$$

Yahan $c(s)$ un marks ki ginti hai jo $s$ ke barabar ya usse chhote hain. Marks kisi bhi kram mein aate hain. Do baar likha mark do baar gina jaata hai.

**Smooth.** Rate har step par thoda ghatta hai, aise ki har `span` steps mein wo `keep` se multiply ho jaaye:

$$\text{smooth}(s) = \text{base} \cdot \text{keep}^{\,s / \text{span}}$$

Power $s / \text{span}$ ek aam fraction hai, use round nahi karte.

**`turned_down(base, marks, factor, keep, span, steps)` likho.** `marks` aur `steps` 1-D integer arrays hain, baaki numbers hain. `steps` jitne lambe do float arrays return karo: har pooche gaye step par notched rate aur smooth rate, usi kram mein jisme pucha gaya. Inputs ko mat badalna.

Step numbers `1000000000` tak jaate hain, isliye ek ek step chal kar mat jaana. Function ke aas paas ka program cases padhta hai aur result print karta hai.
