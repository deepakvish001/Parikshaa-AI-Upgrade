Brands ko do counters mein aise baanto ki har counter ke andar ke cost jitne ho sakein utne ek jaise hon. Har brand poora ek counter ko jaata hai; har counter ko kam se kam ek.

$V$ saare $n$ costs ka variance hai ($n$ se bhaag). $n_A$, $n_B$ repairs aur $V_{A}$, $V_{B}$ variance wale counters ke liye:

$$\text{fall} = V - \frac{n_A}{n} V_A - \frac{n_B}{n} V_B$$

**`split_brands(brand, cost, k)` likho.** `brand` (values `0` se `k-1`) aur `cost` $n$ lambai ke 1-D integer arrays hain. Sabse badi fall wala baantwara nikaalo. **Saste counter** (kam mean cost) ke brands badhte kram mein **aur fall return karo**.

- Bina repair wala brand kisi counter ka nahi aur kabhi return nahi hota.
- `1e-9` se kam farak wali falls barabar. Best jitne achhe baantwaron mein se saste counter mein **sabse kam brands** wala lo.
- List mein sirf ek brand ho, ya best fall `1e-9` se neeche ho, to khaali list aur `0.0` return karo.

Inputs mat badalna.
