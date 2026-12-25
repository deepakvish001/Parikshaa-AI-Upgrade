Harbour ke signal mast par 30 lamps hain, sab band. Pier par `n` switches lage hain, number `1` se `n`. Switch `i` dabane par wo lamps palat jaate hain jo `a[i]` ke set bits me hain.

Keeper ko ek kaam `(l, x)` milta hai. Wo switch `l` se shuru karke bade numbers ki taraf chalti hai. Jin switches ko wo paar kar chuki hai unme se koi bhi daba sakti hai, har ek zyada se zyada ek baar. Aakhir me theek wahi lamps jalne chahiye jo `x` ke set bits me hain.

**Har kaam ke liye batao ki use kam se kam kitne switches paar karne honge (switch `l` pehla gina jaata hai), ya `-1` agar ye ho hi nahi sakta.** Har kaam sab lamps band hone se shuru hota hai.

Function `lampsNeeded(a, jobs)` likho (Python aur C me: `lamps_needed`) jo har kaam ka jawab lautaye.
