Bade flat ka kiraya aam taur par zyada hota hai. Tumhare paas ek colony ke kuch flats hain: har ek ka size $x$ square metre mein, aur uska kiraya $y$ sau rupayon mein. Tumhe ek seedhi line chahiye jo inke saath chale:

$$\text{rent} = \text{slope} \cdot \text{size} + \text{intercept}$$

**Slope** batata hai ki ek square metre badhne par kiraya kitna badhta hai. **Intercept** wo jagah hai jahan line size 0 par hoti hai. Sabse achhi line average se nikal aati hai. Maan lo $\bar{x}$ average size hai aur $\bar{y}$ average kiraya. Tab

$$\text{slope} = \frac{\sum (x_i - \bar{x})(y_i - \bar{y})}{\sum (x_i - \bar{x})^2}$$

$$\text{intercept} = \bar{y} - \text{slope} \cdot \bar{x}$$

Yahan $x_i$ aur $y_i$ flat number $i$ ka size aur kiraya hain, aur $\sum$ ka matlab hai: ise saare flats par jodo.

**`rent_line(size, rent)` likho.** Dono barabar lambai ke 1-D arrays hain, poore numbers ke. Slope aur intercept return karo. Agar saare size barabar hon, to fraction ka neeche wala hissa 0 hota hai; tab slope `0` hai aur intercept average kiraya hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
