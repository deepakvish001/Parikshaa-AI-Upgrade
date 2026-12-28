Ek forest khet ki yield ka andaza apne trees ke **mean** se lagata hai. Wahi forest doosri rows par dobara train karo to andaza thoda hil jaata hai. Kitna hilta hai, wo uska **variance** hai, aur zyada trees se wo chhota hona chahiye. Kheti office jaanna chahta hai ki kitne trees ke paise dena theek hai.

Trees ke baare mein ye pata hai:

- Har akele tree ke andaze ka variance ek hi hai, $v$.
- Koi bhi do alag trees $a$ aur $b$ ek jaisi had tak milte julte hain. Unka correlation $r$ percent hai, yaani

$$\text{Cov}(a, b) = \frac{r}{100} \cdot v$$

Yaad rakho ki jod ka variance **saare ordered pairs** ke covariance ka jod hai, tree khud apne saath bhi, aur $\text{Cov}(a, a) = v$ hai.

**Kaagaz par formula nikalo, phir `enough_trees(v, r, trees, goal)` likho.** Chaaron ek hi lambai ke 1-D arrays hain, poore numbers ke (`int64`), har forest ki ek entry. Teen arrays return karo:

- `now`: `trees` trees ke mean ka variance.
- `floor`: wo value jiske paas ye variance aata hai jab trees ki ginti bina ruke badhti jaaye.
- `need`: trees ki sabse chhoti ginti, kam se kam 1, jiske liye mean ka variance **zyada se zyada** `goal` ho; ya `-1` jab kitne bhi trees se wahan na pahunche.

`need` bilkul exact hona chahiye, aur wo bahut bada number ho sakta hai, isliye ek ek karke trees ki ginti aazmana nahi chalega. Inputs ko mat badalna.
