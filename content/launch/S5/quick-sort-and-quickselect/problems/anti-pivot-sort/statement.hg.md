Board exams ke baad Kendriya Vidyalaya No. 2 ke exam cell ko answer sheets bundles me milti hain. Har sheet par ek sheet number hai. Mr. Iyer ko har bundle checkers ke paas jaane se pehle sheet number ke badhte kram me lagana hai.

Bundles random nahi hote. Ek hall ka bundle **pehle se sorted** aata hai. Ulta rakha gaya bundle **ulta** aata hai. Peeth se peeth mila kar baandhe gaye do halls **pehle badhte aur phir ghatte** aate hain. Re-check bundle ki har sheet par **ek hi number** hota hai, aur kuch bundles me sirf do ya teen alag numbers hote hain.

**Sheet numbers sort karo aur badhte kram me print karo.** Barabar numbers sab print hote hain.

Ise apne quick sort se likho, aur use in bundles ko jhelne layak banao:

- `partition3(a, lo, hi, v)` (Python me `partition3(a, v)`, jo teen nayi lists lautata hai; C me `partition3(a, lo, hi, v, &lt, &gt)`): `a[lo..hi]` ko `< v`, `== v` aur `> v` wale items me baanto, aur lautao ki barabar block kahan shuru aur kahan khatam hota hai.
- `quickSort3(a, lo, hi)` (Python me `quick_sort3(a)`, jo nayi sorted list lautata hai; C me `quick_sort3`): range me se pivot `v` **random** chuno, `partition3` se baanto, aur dono bahar wale hisse sort karo. Chhote hisse me recurse karo aur bade par loop chalao, taaki recursion uthla rahe.

Fixed pivot (pehla, aakhri ya beech ka item) ya two-way split wala quick sort in me se kuch bundles par time se bahar chala jaata hai. Tumhari language ka library sort bhi maana jaata hai, par is samasya ka maksad ye dekhna hai ki laaparwah quick sort kyun fail hota hai, aur aisa likhna jo fail na ho.
