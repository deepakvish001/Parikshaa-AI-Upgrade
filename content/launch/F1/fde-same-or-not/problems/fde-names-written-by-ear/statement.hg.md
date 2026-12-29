**`alike(a, b)` likho**: do naam ek hi ho sakte hain to `True` return karo, warna `False`.

Eye camp mein volunteer naam waise likhta hai jaise sunta hai. Opticians ke system ka `Lakshmi Chaudhary` camp sheet par `Laxmi Chowdhari` hai. Par `Ramesh` aur `Rakesh` do alag aadmi hain.

**Words.** Letters chhote karo, aur jo `a` se `z` nahi hai use space maano. Words mein todo aur titles `shri`, `smt`, `km` aur `dr` hata do. Kisi ek naam mein koi word na bache to jawab `False` hai.

**Key.** Har word ko uski key mein badlo, isi kram se:

1. Ek ke baad ek, word mein har jagah badlo: `ksh` ko `x`, `ph` ko `f`, `ee` ko `i`, `oo` ko `u`, `w` ko `v`, `z` ko `j`, `y` ko `i`, `au` ko `o`, `ou` ko `o`, `ov` ko `o`.
2. Har wo `h` hatao jo pehla letter nahi hai.
3. Ek hi letter lagataar kai baar ho to use ek baar rakho.

Yaani `lakshmi` ban jaata hai `laxmi`, aur `chaudhary` aur `chowdhari` dono ban jaate hain `codari`.

**Do words alike hain** agar unki keys barabar hain. Wo tab bhi alike hain jab dono keys mein **kam se kam 5** letters hon, pehla letter same ho, aakhri letter same ho, aur

- ek key doosri key ho jisme ek letter chhoot gaya, ya
- ek key ke do padosi letters swap karne par dono barabar ho jaayen.

**Badla hua** letter alike nahi hai: `rames` aur `rakes` alag rehte hain.

**Do naam alike hain** agar un mein words ki ginti same hai aur har word usi jagah ke word se alike hai.
