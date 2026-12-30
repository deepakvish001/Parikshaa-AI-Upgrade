**College ke notice feed ke liye class `Loader` likho jo logon ke naam ki kai chhoti maangon ko staff register ki thodi si calls me jod de.**

Program ek `Loader(fetch, limit)` banata hai aur do methods call karta hai.

- `ask(key, reply)`: ek notice ko `key` wale ka naam chahiye. Abhi kuch call mat karo; bas note karo. `reply` ek function hai jo jawab ka intezaar karta hai.
- `tick()`: ek tick poora hua. Abhi intezaar kar rahe har ask ka jawab do, uska `reply(answer)` theek ek baar call karke.

**Calls.** `fetch(keys)` register se poochta hai. `keys` 1 se `limit` tak keys ki list hai. Ek tick me har key ek hi baar fetch hoti hai, chaahe use kitnon ne maanga ho. Keys us kram me lo jisme har ek abhi intezaar kar rahe asks me pehli baar aayi, aur agli call shuru karne se pehle har call ko `limit` tak bharo. Agar kuch intezaar me nahi, to koi call mat karo.

**Kya wapas aata hai.** `fetch` pairs `(key, name)` ki list register ke apne kram me lautata hai, jo tumhara kram nahi hai. Jis key ko register nahi jaanta wo list me nahi hoti: uska jawab `None` hai. Agar poori call fail hui, to `fetch` list ki jagah `None` lautata hai: us call ki har key ka jawab constant `FAILED` hai. Dobara koshish mat karo. Tick ki baaki calls par iska koi asar nahi.

**Replies.** Pehle tick ki saari calls karo. Phir replies call karo, asks ke kram me.

**Reply phir se `ask` call kar sakta hai**, turant, tumhare `tick()` ke andar se. Aisa ask agle tick ka hai.

Ticks ke beech koi naam yaad mat rakho: baad ke tick me phir maangi gayi key phir fetch hoti hai.

**Java, C++ aur JavaScript me.**

- Java: dono functions ko `fetch.call(keys)` aur `reply.call(answer)` likhkar call karo. Constant `Loader.FAILED` hai.
- Java aur C++: `fetch` `Row` ki list lautata hai, Java me `row.key()` aur `row.name()`, C++ me `row.key` aur `row.name`. Jawab ek string hai, aur `FAILED` aisi string hai jo kisi ka naam nahi hai.
- JavaScript: `fetch` ek array lautata hai, jiska har item pair `[key, name]` hai.
- `None` Java aur JavaScript me `null` hai, aur C++ me `nullopt`: call fail hone par bhi, aur anjaan key ke jawab me bhi.
