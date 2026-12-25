Festival ke stage par light effects hain. Effect ek brightness `x` leta hai aur nayi brightness wapas deta hai. `abstract long apply(long x)` method wali abstract class `Effect` pehle se likhi hai.

**Class `Effects` likho jisme static method `Effect make(String kind, int k)` ho.** Har call ek naya effect object return karti hai. Kinds ye hain:

- `add`: `x + k` return karta hai.
- `cap`: `x` aur `k` mein se chhota return karta hai.
- `rise`: `x + k * c` return karta hai, jahan `c` ye hai ki **ye object** kitni baar use hua hai, is baar ko milakar.
- `echo`: wo `x` return karta hai jo **is object** ko pichhli baar mila tha. Pehli baar use hone par `k` return karta hai.

Same kind aur `k` se bane do effects alag hain: ek ko use karne se doosra kabhi nahi badalta. Input padhne aur print karne wala program likha hua hai.
