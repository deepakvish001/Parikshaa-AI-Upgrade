Pichhle chapter me har window ka size same tha, k. Bahut se sawaal koi size nahi dete. Wo ek **rule** dete hain, aur poochhte hain ki us rule ko maanne wala sabse lamba ya sabse chhota stretch kaunsa hai:

- Letters ka sabse lamba run jisme koi letter do baar na ho.
- Dinon ka sabse chhota run jiska total ek goal tak pahunche.
- Kitne stretches me zyada se zyada k "bure" items hain, ya theek k.
- Text ka sabse chhota tukda jisme ek word ka har letter ho.

Dheema tareeka har start aur har end aazmaata hai: lagbhag n^2 / 2 stretches, yaani O(n^2) ya usse bhi bura. n = 2·10^5 ke liye ye 2·10^10 stretches hain. Bahut zyada dheema.

**Variable sliding window** 2 pointers rakhti hai, `l` aur `r`. Window `a[l .. r]` hai. Right end `r` ek baar me 1 kadam aage badhta hai. Left end `l` bhi sirf aage badhta hai. Jab window rule todti hai, to `l` tab tak aage badhta hai jab tak rule phir se sahi na ho jaaye. To window right par **badhti** hai aur left par **sikudti** hai, aur uska size badalta rehta hai.

Har pointer zyada se zyada n baar chalta hai. Isliye poora scan O(n) hai, chahe `for` loop ke andar ek `while` loop ho.

> **Note:** Window tab kaam karti hai jab rule **monotone** ho: agar ek stretch rule maanta hai, to uske andar ka har chhota stretch bhi maanta hai. Positive numbers ke sums, counts aur "koi repeat nahi" aise hi chalte hain. Negative numbers wale sums aise nahi chalte.
