Eye camp mein volunteer naam waise likhta hai jaise sunta hai. Opticians ke system mein wahi patient `Lakshmi Chaudhary` hai, camp sheet par `Laxmi Chowdhari`. Par `Ramesh` aur `Rakesh` do alag aadmi hain, aur search ka pehla version unhe baar baar mila deta tha.

**`alike(a, b)` likho**: `True` agar do naam ek hi ho sakte hain, warna `False`.

**Words.** Letters chhote karo, aur jo bhi `a` se `z` ka letter nahi hai use space maano. Words mein todo aur titles `shri`, `smt`, `km` aur `dr` hata do. Agar kisi ek naam mein koi word na bache, to jawab `False` hai.

**Key.** Har word ko uski key mein badlo, isi kram se:

1. Ek ke baad ek, word mein har jagah badlo: `ksh` ko `x`, `ph` ko `f`, `ee` ko `i`, `oo` ko `u`, `w` ko `v`, `z` ko `j`, `y` ko `i`, `au` ko `o`, `ou` ko `o`, `ov` ko `o`.
2. Har wo `h` hatao jo pehla letter nahi hai.
3. Jahan ek hi letter lagataar do ya zyada baar ho, wahan use ek baar rakho.

`lakshmi` ban jaata hai `laxmi`, `chaudhary` aur `chowdhari` dono ban jaate hain `codari`.

**Do words alike hain** agar unki keys barabar hain, ya ye sab sach hai: dono keys mein **kam se kam 5** letters hain, pehla letter same hai, aakhri letter same hai, aur

- ek key doosri key hai jisme ek letter chhoot gaya, ya
- ek key ke do padosi letters badalne (swap) par dono barabar ho jaati hain.

**Badla hua** letter alike nahi hai: isi se `rames` aur `rakes` alag rehte hain.

**Do naam alike hain** agar un mein words ki ginti same hai aur har word usi jagah ke word se alike hai.
