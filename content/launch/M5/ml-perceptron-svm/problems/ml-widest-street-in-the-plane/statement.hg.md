Gaon ke mele mein chai ke stall aur khilone ke stall ek bade maidan par khade hain. Har stall ek point hai jiske coordinates poore numbers hain. Mele ko ek **seedhi gali** chahiye, dono taraf bina ant ke, jiske ek taraf saare chai stall hon aur doosri taraf saare khilone stall. Gali ke andar koi stall nahi ho sakta, par stall uske kinaare ko chhoo sakte hain. Gali **jitni ho sake utni chaudi** honi chahiye.

Gali apni beech ki line se batayi jaati hai

$$a \cdot x + b \cdot y = c \quad \text{with} \quad a^2 + b^2 = 1$$

jahan $(a, b)$ **chai stalls ki taraf** dikhata hai. Isliye har chai stall ka $a x + b y - c \ge \frac{\text{width}}{2}$ hai aur har khilone stall ka $a x + b y - c \le -\frac{\text{width}}{2}$.

**`widest_lane(tea, toy)` likho.** `tea` ka shape `(m, 2)` hai aur `toy` ka `(k, 2)`, dono integer arrays. Paanch values return karo: width, `a`, `b`, `c`, aur kitne stall sabse chaudi gali ke **kinaare ko chhoote hain**. Ginti exact karo; ek hi point par khade stall alag alag gine jaate hain. Agar 0 se zyada width wali koi gali nahi hai, to paanch zero return karo. Inputs ko mat badalna.

Jab gali hoti hai, to sabse chaudi gali apni width ki akeli hoti hai, isliye jawab mein kabhi shak nahi.
