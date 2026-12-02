Neeche ke dono programs code ke andar likha chhota sa log use karte hain, to tum unhe bina input ke chala sakte ho. Log badlo aur dobara chalao.

**Hal kiya udaharan 1: review calendar.** Ek learner ne 1 hafte me 6 galtiyan likhi, din 1, 1, 2, 4, 4 aur 6 par. Program har ek ko din d + 1, d + 3, d + 7 aur d + 21 par rakhta hai, aur har wo din print karta hai jis par review hai, review r ke liye `problem#r` ke roop me.

Output padho: 13 dinon par 24 reviews. Sabse bhara din 5 hai, 3 reviews ke saath: `bus-queue#2`, `coin-split#1` aur `long-lines#1`. Din 6 par koi nahi, aur din 13 ke baad din 22 tak kuch due nahi. Bojh chhota hai aur faila hua hai, isi liye ye aadat tik sakti hai.

Din sorted aate hain kyunki C++ `map<int, vector<string>>` use karta hai aur Java `TreeMap<Integer, List<String>>`. Ek din ke andar items log ka order rakhte hain.

**Pehle andaaza lagao:** 7th galti din 7 par aati hai. Kin dinon ko 1 review aur milta hai? Din 8, 10, 14 aur 28. Tab din 8 par 3 reviews hain aur wo din 5 ke barabar hai, par program phir bhi din 5 batata hai: wo pehla sabse bhara din rakhta hai, kyunki wo `>` use karta hai, `>=` nahi.

**Hal kiya udaharan 2: log ko coach ki tarah padho.** 2 hafte baad usi learner ke log me 11 rows hain. Program har category ginta hai, 3 ya zyaada baar aayi categories ki list banata hai, aur un problems ki list jo 2nd baar log hue.

Output kehta hai edge 4 baar aur overflow 3 baar, to checklist me 2 sawaal jaate hain: "kya maine n = 1, barabar values aur aakhri element try kiya?" aur "kya koi sum ya product 2^31 - 1 ke paar ja sakta hai?". `lamp-grid` aur `bus-queue` dobara log hue: review tika nahi, to unke review ke din nayi entry se phir shuru hote hain.

Dekho ginti kya nahi kehti. Algorithm ki 1 row ye saabit nahi karti ki tumhare algorithms theek hain. Wo bas itna kehti hai ki sirf 1 algorithm galti log tak pahunchi. Jo problem tumne kabhi try hi nahi kiya, wo koi row nahi chhodta.
