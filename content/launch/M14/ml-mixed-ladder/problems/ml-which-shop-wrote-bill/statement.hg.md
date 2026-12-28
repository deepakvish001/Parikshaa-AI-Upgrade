Ek wholesaler ko aise bills milte hain jinse dukaan ka naam phat gaya hai. Har dukaandaar apne tareeke se spelling likhta hai, isliye wo har phate bill ko har dukaan ke purane bills se milati hai. Iske liye uske paas program hai. **Lambe bills hamesha pehli dukaan ko jaate hain**, chahe kisi ne bhi likhe hon. Kuch chhote bills bhi, aur uski wajah alag hai. Galti ek se zyada hai.

Bill chhote letters aur `-` ka ek word hai, yaani `V = 27` symbols. Har bill ke aage ek start mark bhi hota hai, jo khud symbol nahi hai. Ek dukaan ke liye $N(a, b)$ ginta hai ki uske purane bills mein symbol $b$ kitni baar $a$ ke **theek baad** aaya, jahan $a$ start mark bhi ho sakta hai. Har bill alag gina jaata hai: uske aakhri symbol ke baad kuch nahi aata. Dukaan ka $a$ ke baad $b$ likhne ka chance hai

$$P(b \mid a) = \frac{N(a, b) + \alpha}{\sum_{b'} N(a, b') + \alpha V}$$

Poore bill ka chance in sab chances ka product hai, uske har symbol par, start mark ke baad wala pehla symbol bhi shaamil. Sabse bade chance wali dukaan ko likhne wala maana jaata hai.

**`whose_bills(old, new, alpha)` ko theek karo.** `old` ek list hai jisme har dukaan ke purane bills ki ek list hai, `new` phate bills ki list hai, aur `alpha` 0 se bada float hai. Har phate bill ke liye, kram mein, dukaan ka number (0 se gina) aur us dukaan par bill ke chance ka **natural logarithm**, ye jodi return karo. Agar kai dukaanon ke logarithm sabse achhe se zyada se zyada `0.000000001` door hon, to unmein sabse chhota number lo, aur usi ka logarithm return karo.

Starter mein poora toota hua program hai.
