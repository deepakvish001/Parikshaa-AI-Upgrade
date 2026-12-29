**`async def weigh_all(n, weigh)` likho.** `weigh(i)` ek coroutine hai jo parcel `i` (`0` se `n − 1`) tol kar weight grams mein deta hai; alag parcels ko alag time lagta hai. **Saare** ek saath, `0, 1, ..., n − 1` ke order mein shuru karo, aur aisi list return karo jisme position `i` par parcel `i` ka weight ho.

Function ke aas paas ka program likha hua hai. Wo note karta hai ki taraazu kis order mein khatam hue aur ek hi pal mein zyada se zyada kitne parcels tole ja rahe the.
