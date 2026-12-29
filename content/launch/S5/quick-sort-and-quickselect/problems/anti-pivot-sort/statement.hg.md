**`n` sheet numbers ko sort karke badhte order me print karo**, barabar wale bhi.

Inputs random nahi hain: kuch **pehle se sorted**, **ulte**, **pehle badhte phir ghat-te**, sab par **same number**, ya sirf do teen alag numbers wale hain. Apna quick sort likho jo inhe jhel le:

- `partition3(a, lo, hi, v)` (Python me `partition3(a, v)`, jo teen nayi lists lautaata hai; C me `partition3(a, lo, hi, v, &lt, &gt)`): `a[lo..hi]` ko `< v`, `== v` aur `> v` me baanto, aur batao barabar wala block kahan se kahan tak hai.
- `quickSort3(a, lo, hi)` (Python me `quick_sort3(a)`, jo nayi sorted list lautaata hai; C me `quick_sort3`): pivot `v` range se **random** chuno, `partition3` se baanto, aur dono bahari hisse sort karo. Chhote hisse par recursion aur bade par loop chalao, taaki recursion uthli rahe.

Fix pivot (pehla, aakhri ya beech wala) ya do hisson wala quick sort kuch inputs par time out ho jaata hai. Language ka library sort bhi accept hota hai, par maqsad aisa quick sort likhna hai jo fail na ho.
