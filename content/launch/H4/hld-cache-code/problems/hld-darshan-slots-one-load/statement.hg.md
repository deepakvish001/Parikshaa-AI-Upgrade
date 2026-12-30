**Ek class `SlotDesk` likho jo yatriyon ko bataye ki kisi din kitne darshan slots khaali hain, aur same din ka intezaar karne wale sab logon ke liye dheeme database se sirf ek baar pooche.**

Program ek `SlotDesk(start, keep)` banata hai. `start(day)` ek function hai: wo database ko ek sawaal bhejta hai, jise **load** kehte hain, aur load ka number turant lautata hai. Jawab baad me aata hai. `now` poore seconds me hai aur kabhi peeche nahi jaata.

- `ask(now, caller, day)` khaali slots ki ginti lautata hai agar desk rakha hua number use kar sakta hai. Warna wo `None` lautata hai aur caller intezaar karta hai: us din ka **open** load ho to uska, nahi to ek naye load ka jo tum start karte ho.
- `loaded(now, load, slots)` har jawab paaye load ke liye ek baar call hota hai. `slots` ek number hai, jo 0 bhi ho sakta hai, ya `None` agar load fail hua. Is load ka intezaar karne wale callers lautao, jis kram me unhone poocha tha.
- `booked(now, day)` batata hai ki abhi kisi ne is din ki booking ki hai, isliye purane numbers ab galat hain.

Niyam:

- Load apne start se tab tak open hai jab tak uska jawab na aaye ya uske din ki booking na ho, jo bhi pehle ho.
- Agar load ko open rehte hue second `t` par number mila, to wo number us din ke liye rakha jaata hai. Use tab tak use kar sakte ho jab tak `now < t + keep`, aur sirf us din ki booking hone tak.
- Agar load raaste me tha aur us din ki booking ho gayi, to uske callers ko tab bhi uska jawab milta hai, par wo number rakha nahi jaata, aur koi naya caller is load se nahi judta.
- Failure rakha nahi jaata, aur uske callers ke liye tum naya load start nahi karte. Agla `ask` load start karta hai.

**Java, C++ aur JavaScript me.**

- `None` ki jagah, chaahe `ask` use lautaye ya wo `slots` me aaye, Java (type `Integer`) aur JavaScript me `null` hai, aur C++ me `nullopt` (type `optional<int>`).
- Java: `start` ek `Starter` object ke roop me milta hai; `starter.start(day)` load shuru karta hai. C++ aur JavaScript me ye ek function hai, `start(day)`.
- `loaded` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautata hai.
