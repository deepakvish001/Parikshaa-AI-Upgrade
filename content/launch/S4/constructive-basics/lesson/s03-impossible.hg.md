-1 kab print karna chahiye? Tab nahi jab tumhe jawab nahi mila, balki tab jab tum **prove** kar sako ki koi jawab hai hi nahi. Proof lagbhag hamesha ek **invariant** hota hai: kuch aisa jo har valid jawab me hona chahiye, aur jo input de nahi sakta. 3 tarah ke invariants zyaadatar problems sambhaal lete hain.

**Parity.** Kuch sums ya counts hamesha even ya hamesha odd hote hain. 1..n ka ek permutation p lo jisme har i ke liye p[p[i]] = i aur p[i] ≠ i ho. Ye numbers ko swap kiye gaye pairs me baant deta hai, to n even hona chahiye, aur n = 5 ke liye jawab -1 hai. Isi tarah, n values jo har ek +1 ya −1 hain, unka sum 0 tabhi ho sakta hai jab n even ho.

**Sum ki seemayein.** Agar har value ka ek sabse chhota aur sabse bada size hai, to total ek dabbe me band hai. n distinct positive integers ka sum kam se kam 1 + 2 + ... + n = n(n + 1)/2 hai, to isse chhota target -1 hai. Agar values zyaada se zyaada m bhi hain, to sum zyaada se zyaada m + (m − 1) + ... + (m − n + 1) hai. In 2 seemaon ke beech, kadam-kadam ka sudhaar aksar har total tak pahunch jaata hai.

**Counts.** Gino ki jawab ko kya chahiye aur input kya deta hai. n numbers me sirf n − 1 bagal wale pairs hain, to "theek k jagah jahan ek number agle se bada ho" ke liye k ≤ n − 1 chahiye. Length n ki string jisme koi 2 bagal wale letters barabar na hon, 1 letter ko zyaada se zyaada ⌈n/2⌉ baar use karti hai.

**Udaharan: diya hua sum aur diya hua xor.** Zyaada se zyaada 3 non-negative integers print karo jinka sum s aur xor x ho, ya -1. Mukhya identity hai a + b = (a xor b) + 2 · (a and b). Jodna xor plus carries hai, aur har carry neeche wale bit ke 2 ke barabar hai. To kisi bhi numbers ke liye:

- sum kabhi xor se neeche nahi hota: x ≤ s;
- sum aur xor ka sabse neeche wala bit same hai, kyunki dono odd numbers ko mod 2 me ginte hain: s − x even hai.

Yahi invariants hain. Jab dono sahi hon, d = (s − x)/2 rakho aur x, d, d print karo. d ki 2 copies xor me cancel ho jaati hain, to xor x hai, aur sum x + 2d = s hai.

**Hal kiya udaharan 2** sirf is proof par bharosa nahi karta. Ek brute force x, s ≤ 40 wale saare 1681 pairs ke liye har a, b aur c = s − a − b try karta hai, aur 441 possible pairs paata hai. Rule "x ≤ s aur s − x even" saare 1681 par usse milta hai, aur x, d, d saare 441 par checker pass karta hai. Phir wo 5 queries ka jawab deta hai, x = 5, s = 8 (s − x = 3 odd hai) aur x = 6, s = 4 (x > s) ke liye -1 ke saath. Aakhri query me s 10^12 ke paas hai, to values 64-bit hain.

> **Note:** Jo construction apna checker pass karti hai, wo jawab wali side prove karti hai. Sirf ek brute force, ya ek proof, batata hai ki tumhara -1 bas ek chhoota hua idea nahi hai. Apne -1 cases ko har chhote input par brute force se milaao.
