Ek mele mein `k` laddoo counters hain. Farhan har round mein ek laddoo khaata hai aur use 0 se 10 tak marks deta hai. Use achhe laddoo abhi chahiye, par jo counter sirf ek do baar try hua hai wo jitna dikhta hai usse behtar ho sakta hai.

**Marks.** `marks` mein har counter ki ek row hai. Ek counter ke laddoo tay kram mein aate hain: counter `a` par uski **pehli** visit `marks[a, 0]` deti hai, wahan doosri visit `marks[a, 1]`, aur aise hi aage, round chahe koi bhi ho.

**Wo kaise chunta hai.** Rounds ke number $t = 1, 2, \dots, T$ hain.

- Round 1 se $k$ tak wo counter 1 se $k$ par kram se ek ek baar jaata hai. Agar $T < k$ ho, to wo round $T$ ke baad ruk jaata hai.
- Uske baad har round mein wo counter $a$ ko ye ummeed wala score deta hai

$$H_a = m_a + c \sqrt{\frac{\ln t}{n_a}}$$

Yahan $m_a$ counter $a$ par ab tak mile marks ka average hai, $n_a$ wahan ab tak ki visits ki ginti hai, $t$ us round ka number hai jo ab khela jaayega, $\ln$ natural log hai, aur $c$ batata hai ki wo kitna jigyasu hai. Wo sabse bade score wale counter par jaata hai. Jin scores mein `1e-9` tak ka farq ho wo barabar hain, aur tab **sabse chhote number** wala counter jeetta hai.

**Regret.** Har counter ke pehle $T$ marks jodo: wahin tike rehne par use itna milta. Regret in sums mein sabse bada minus wo marks jo use sach mein mile. Ye negative bhi ho sakta hai.

**`hopeful_visits(marks, c)` likho.** `marks` shape `(k, T)` ka integer array hai. Har round ke counter ka array return karo, **0 se gin kar**, aur saath mein regret. Function ke aas paas ka program cases padhta hai, har counter mein 1 jodta hai aur print karta hai.
