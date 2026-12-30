**Ek class `FairLine` likho jo video workers ko coaching institutes me fair tareeke se baante, taaki 500 videos wala institute us institute ko na roke jiska ek hi video hai.**

Program ek `FairLine(cap)` banata hai aur chaar methods call karta hai. Samay ka koi role nahi: calls diye hue kram me hoti hain.

- `add(customer, video)`: naya video us customer ki apni queue ke **end** me judta hai. Video ke naam kabhi dobara nahi aate.
- `take()`: ek worker khaali hai. Wo pair `(customer, video)` lautao jis par use kaam karna hai, ya `None`. Wo video ab **running** hai.
- `done(customer, video)`: ye running video poora hua.
- `crash(customer, video)`: is running video ka worker mar gaya. Video ab running nahi hai aur apne customer ki apni queue ke **front** me wapas jaata hai.

**Turn kise milta hai.** Customers ek circle me khade hain, ek order me.

- Customer circle me theek tab tak hai jab tak uski apni queue me kam se kam ek video waiting hai. Jab khaali queue me video aata hai, `add` se ya `crash` se, customer circle ke **end** me judta hai. Circle me uski purani jagah use wapas nahi milti.
- `take` circle ke front se pehla aisa customer dhoondhta hai jiske `cap` se kam videos running hain, aur us customer ki apni queue ka pehla video deta hai. Aisa customer na ho to `None` lautao aur kuch mat badlo.
- Jis customer ko turn mila wo circle ke end me jaata hai, ya uski queue ab khaali ho to circle se nikal jaata hai.
- Jin customers ko chhoda gaya, kyunki unke `cap` videos running the, wo apni jagah par rehte hain.
- Jo customer pehle se circle me hai, uska `add` ya `crash` use nahi hilata. `done` kisi ko nahi hilata.

Sirf `take` kuch lautata hai.

**Java, C++ aur JavaScript me.**

- Java aur C++: `take` ek `Job` lautata hai jisme `customer` aur `video` hain. `None` ki jagah `null` (Java) ya `nullopt` (C++) lautao.
- JavaScript: `take` `{ customer, video }` ya `null` lautata hai.
