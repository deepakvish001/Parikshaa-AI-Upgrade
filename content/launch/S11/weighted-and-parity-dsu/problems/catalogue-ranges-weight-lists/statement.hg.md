`n` coins hain, aur coin `i` ka weight `lo_i` se `hi_i` tak koi whole number milligrams hai. Phir `q` reports aati hain; report `a b d` kehti hai ki **coin `b`, coin `a` se theek `d` mg bhaari hai** (negative `d` matlab halka).

- Report **impossible** hai agar koi bhi weights ki list saari ranges, pehle accept hui reports aur ye report ek saath na maan sake. Wo phenk di jaati hai; baaki har report accept hoti hai.
- *Weight list* `n` me se har coin ko ek weight deti hai.

**Har report ke baad batao ki kitni weight lists ranges aur saari accepted reports maanti hain, modulo `1000000007`.** Phenki gayi report ke liye `NO` print karo.

Function `weightLists(lo, hi, reports)` likho (Python aur C me: `weight_lists`) jo har report ke liye ek number lautaye, phenki gayi report ke liye `-1`.
