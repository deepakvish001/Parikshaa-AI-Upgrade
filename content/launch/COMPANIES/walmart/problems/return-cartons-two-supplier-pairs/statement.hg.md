Ek store bache hue saabun warehouse ko wapas bhejta hai. `n` return cartons hain. Carton `i` me `units[i]` bars hain aur wo supplier `supplier[i]` se aaya tha.

Do cartons ko ek shipment me tabhi joda ja sakta hai jab **dono** niyam poore hon:

- dono ke bars ka total `k` se divisible ho, taaki `k` wale crates poore bharein;
- dono **alag** suppliers se aaye hon.

**Gino ki cartons ke kitne pairs jode ja sakte hain.** Pair matlab do alag cartons, aur unka kram matter nahi karta. Sirf pairs ginne hain: ek carton kai pairs me aa sakta hai.

Function `mergeablePairs(n, k, units, supplier)` likho (Python aur C me: `mergeable_pairs`) jo ye ginti lautaye.
