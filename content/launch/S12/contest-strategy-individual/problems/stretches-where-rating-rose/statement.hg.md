Ek harbour rowing league apni `n` races me se har ek ka rating change `delta[i]` batati hai. Rating ka ek **floor** `floor` hai: har race ke baad floor se neeche wali rating floor par utha di jaati hai.

`start` rating wala ek rower purane results se jaanna chahta hai ki season ke kaunse hisse row karne layak the. Ek stretch matlab races `l, l+1, ..., r`: rating `start` se shuru karo, sirf inhi races ko kram se row karo, wahi changes aur wahi floor.

**Aise stretches gino jinke ant me rating `start` se strictly zyada ho.**

Function `risingStretches(start, floor, delta)` likho (Python aur C me: `rising_stretches`; C me floor ka naam `bottom` hai).
