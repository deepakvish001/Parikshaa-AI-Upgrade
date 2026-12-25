Ek cricket app do jagah se runs dikhata hai: jo balls phenki ja chuki hain (**past**) aur jo abhi aani hain (**live**). Har screen ko apna view chahiye, aur jisne sunna band kar diya uske liye koi feed kaam nahi karni chahiye.

**Class `Observable` likho.** `new Observable(producer)` sirf `producer` rakhta hai. `source.subscribe(observer)` `producer(subscriber)` call karta hai, har subscribe par ek baar, aur `unsubscribe()` wala object return karta hai. `observer` ke paas `next(v)` aur `complete()` hain. Producer ek **teardown** function return kar sakta hai.

- `subscriber.next(v)` aur `subscriber.complete()` observer tak tab tak pahunchte hain jab tak subscription **closed** na ho: complete ya unsubscribe. Uske baad dono kuch nahi karte.
- Jaise hi kisi ko aur values nahi chahiye, `subscriber.closed` `true` hota hai, taaki producer ke andar ka loop ruk sake.
- Teardown **theek ek baar** chalta hai, jab subscription band ho (observer ke `complete()` ke baad). Agar producer chalte chalte hi band ho gayi, to producer ke return karte hi teardown chalao.

Teen methods **naya** `Observable` dete hain aur jab tak wo subscribe na ho, kisi ko subscribe nahi karte:
- `map(f)` aage `f(v)` bhejta hai.
- `filter(f)` `v` ko tabhi bhejta hai jab `f(v)` true ho.
- `take(n)` use mili pehli `n` values bhejta hai, phir turant complete hokar apna source band karta hai. `take(0)` apne source ko subscribe kiye bina complete hota hai.

Producers aur observers pehle se likhe hue hain.
