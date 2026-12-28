Ek clinic ke thermometer ki reading $X$ ek bell curve par chalti hai. Curve `mean` par sabse ooncha hai, aur `sd` (standard deviation, 0 se zyada) batata hai ki wo kitna chauda hai. $x$ par uski oonchai, jise **density** kehte hain, ye hai

$$f(x) = \frac{1}{\text{sd} \cdot \sqrt{2\pi}} \cdot \exp\left(-\frac{z^2}{2}\right), \quad z = \frac{x - \text{mean}}{\text{sd}}$$

Reading do marks ke beech aane ka chance un dono ke beech curve ke neeche ka area hai.

**`between_marks(mean, sd, first, second)` likho.** `first` aur `second` barabar lambai ke 1-D float arrays hain. Usi lambai ke do arrays return karo:

1. har `first[i]` par density;
2. reading ke `first[i]` aur `second[i]` ke beech aane ka chance.

Dono marks mein se koi bhi bada ho sakta hai; chance kabhi negative nahi hota. Marks barabar hon to wo 0 hai. Inputs ko mat badalna.

Kuch marks mean se bahut door hain, jahan `1e-150` jaise chance aam hain. Aise jawab ke bhi **pehle chhah digits** sahi hone chahiye: uske liye `0` nahi chalega.

Tum `math.erf` aur `math.erfc` use kar sakte ho, jo ek baar mein ek number lete hain. Mean 0 aur sd 1 wali bell ke liye, $a \ge 0$ ho to value ke $-a$ se $a$ tak hone ka chance `math.erf(a / math.sqrt(2))` hai, aur `math.erfc(y)` matlab $1 - $ `math.erf(y)`, jo 0 tak round hue bina nikala jaata hai.
