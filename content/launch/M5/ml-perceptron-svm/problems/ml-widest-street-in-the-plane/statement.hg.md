**Sabse chaudi seedhi gali** nikaalo, dono taraf anant, jiske ek taraf saare chai stall aur doosri taraf saare khilaune stall hon. Stalls poore coordinates wale points hain. Gali ke andar koi stall nahi ho sakta, par uske kinaaron ko chhoo sakta hai.

Gali uski beech wali line se batayi jaati hai

$$a \cdot x + b \cdot y = c \quad \text{with} \quad a^2 + b^2 = 1$$

jahan $(a, b)$ **chai stalls ki taraf** ishara karta hai. To har chai stall ka $a x + b y - c \ge \frac{\text{width}}{2}$ aur har khilaune stall ka $a x + b y - c \le -\frac{\text{width}}{2}$.

**`widest_lane(tea, toy)` likho.** `tea` ka shape `(m, 2)` aur `toy` ka `(k, 2)` hai, dono integer arrays. **Paanch values return karo:** width, `a`, `b`, `c`, aur sabse chaudi gali ke **kinaare ko chhoone wale** stalls ki ginti. Bilkul sahi gino; ek hi point ke stalls alag-alag gine jaate hain. 0 se zyada width wali koi gali na ho to paanch zeros return karo. Inputs mat badalna.

Gali ho to us width wali sabse chaudi gali ek hi hoti hai.
