**Ek class `Retrier` likho jo tay kare ki college agla kaunsa admit card mail kare, har failure ke baad zyada ruke, aur jo card ja hi nahi sakta use park kare.**

Program ek `Retrier(first, cap, tries)` banata hai aur neeche ke methods call karta hai. `now` seconds me samay hai; wo kabhi peeche nahi jaata.

- `add(now, name)`: ek naya card, jo `now` par ready hai. Naam kabhi dobara nahi aata.
- `take(now)`: abhi try karne wale card ka naam lautao, ya koi ready na ho to `None`. Card ready hai jab uska ready time `now` ya usse pehle ka ho. **Sabse pehle ready time** wala chuno; barabari par wo jise apna ready time pehle mila. Phir card waiting cards se nikal jaata hai jab tak uska result na aaye.
- `result(now, name, what)`: is card ka try kaise khatam hua.
  - `"ok"`: chala gaya. Card ko bhool jaao.
  - `"busy"`: mail server busy tha; ye try fail hua. Agar is failure ko milakar card `tries` baar fail ho chuka hai, use park karo. Nahi to wo intezaar karta hai.
  - `"wrong"`: aisa koi address nahi hai. Card ko turant park karo, chahe kitne bhi tries bache hon.
- `parked()`: parked cards ki list lautao, jis kram me wo park hue.
- `again(now)`: office ne addresses theek kar diye. Har parked card `now` par ready ho jaata hai, parked list ke kram me, 0 failures ke saath. Parked list khaali ho jaati hai.

**Intezaar.** Card ki failure number `k` ke baad uska agla ready time `now + min(cap, first × 2^(k-1))` hai, jahan `now` us result ka samay hai.

**Ginti.** Pehla try bhi gina jaata hai: park hone se pehle card kul zyada se zyada `tries` baar try hota hai. `again` ke baad ginti 0 se shuru hoti hai.

Sirf `take` aur `parked` kuch lautate hain.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `take` Java aur JavaScript me `null` lautata hai aur C++ me `nullopt`.
- Java aur C++: `first × 2^(k-1)` itna bada ho sakta hai ki `int` me na aaye.
