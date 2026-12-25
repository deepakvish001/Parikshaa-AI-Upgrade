Ek post office mein har parcel ke liye ek smart taraazu hai. Taraazu ko rukne mein thoda time lagta hai, aur alag parcels ko alag time.

**`async def weigh_all(n, weigh)` likho.** `weigh(i)` ek coroutine hai jo parcel `i` ko tolta hai (parcels `0` se `n − 1` tak numbered hain) aur uska weight grams mein return karta hai. **Saare** parcels ko ek saath taraazu par rakho, `0, 1, ..., n − 1` ke order mein shuru karte hue, aur ek list return karo jisme position `i` par parcel `i` ka weight ho.

Function ke aas paas ka program likha hua hai. Wo note karta hai ki taraazu kis order mein khatam hue aur ek hi pal mein zyada se zyada kitne parcels tole ja rahe the.
