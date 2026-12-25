Ek loco yard mein `k` power points hain. Electric loco ko apna test chalane ke liye `need` points **ek saath** chahiye. Har loco apna alag thread hai.

**Class `PowerYard` likho.**

- `PowerYard(int k)`
- `void use(int need, Runnable test) throws InterruptedException`: tab tak ruko jab tak loco `need` points le sake, unhe pakde hue `test.run()` ek baar chalao, phir saare wapas do.

Yard ke niyam:

- Rukne wale loco ke paas **koi** point nahi hota. Wo saare `need` points ek saath leta hai.
- Pehle aao, pehle pao: koi loco apne se pehle maangne wale loco se pehle points nahi paata, chahe use kam chahiye.
- Test `RuntimeException` phenk kar fail ho sakta hai. Points phir bhi wapas aane chahiye, aur exception `use` ke caller tak pahunchna chahiye.
- Jo locos ek saath chal sakte hain unhe ek saath chalna chahiye.

Class ke aas paas ka program likha hua hai. Wo locos ko laata hai aur unke tests ek ek karke khatam karta hai. Jis loco ko test karna chahiye wo andar hi na aaye to wo `STUCK` print karta hai.
