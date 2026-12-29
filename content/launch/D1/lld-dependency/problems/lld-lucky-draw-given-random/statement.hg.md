**`SeededSource` aur `LuckyDraw` classes likho**, taaki draw ko dobara chalane par wahi winners aayein.

`RandomSource` interface diya hua hai. Uska method `next(limit)` `0` se `limit - 1` tak ka ek number deta hai.

- `SeededSource(seed)` ek `RandomSource` hai. Wo ek number rakhta hai jo shuru mein `seed` hai. Har `next(limit)` use (number × 75 + 74) mod 65537 bana deta hai aur naya number mod `limit` return karta hai.
- `LuckyDraw(source)` apne saare random numbers isi source se leta hai:
  - `enter(name, coupons)` kisi ko aur coupons deta hai aur batata hai uske paas ab kitne hain. Jo pehle hi jeet chuka hai use kuch nahi milta, aur jawab `0` hai.
  - `draw()` ek winner chunta hai aur uska naam deta hai. **Wo `source.next(c)` theek ek baar poochta hai**, jahan `c` box ke saare coupons ki ginti hai. Coupons `0` se gine jaate hain, ek ke baad ek person, us kram mein jisme persons pehli baar aaye, ek person ke saare coupons saath. Jiske paas return hue number wala coupon hai wo jeetta hai, aur uske saare coupons box se nikal jaate hain. Box khaali ho to jawab `-` hai aur source se nahi poocha jaata.
  - `winners()` winners ki ek nayi list deta hai, pehla winner pehle.

Program tumhare draw ko apna source deta hai. Wo source har `limit` likh leta hai jo usse poochi jaaye, aur number tumhare `SeededSource` se ya numbers ki ek fixed row se leta hai. Program `winners()` se mili har list ko khaali bhi kar deta hai.
