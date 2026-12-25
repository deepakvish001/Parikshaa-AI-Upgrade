Mess mein ek shelf par dabbe rakhe jaate hain, jisme `cap` units ki jagah hai. Har dabba apne hisaab se units leta hai. Jab naya dabba fit nahi hota, cook wo dabba hata deta hai jo **sabse purane time se use nahi hua**, baar baar, jab tak naya fit na ho.

**Class `ShelfCache` likho.** `new ShelfCache(cap)` khaali shelf banata hai.

- `get(name)` dabbe ki value return karta hai aur use abhi use hua maanta hai; dabba nahi hai to `-1`.
- `peek(name)` wahi jawab deta hai par kaunsa dabba kab use hua, ye **nahi** badalta.
- `put(name, value, size)` dabbe ko abhi use hua maan kar rakhta hai aur jagah banane ke liye hataye gaye dabbon ke names ka array return karta hai, hatane ke order mein.

Agar `name` pehle se shelf par hai, to `put` pehle purana dabba utaarta hai (uski jagah khaali hoti hai aur wo list mein nahi aata), phir naya rakhta hai. Agar `size > cap` ho, to kuch store nahi hota aur koi aur dabba nahi hatta, par us name ka purana dabba phir bhi hat jaata hai; `[]` return karo.

Class ke aas paas ka program do shelves use karta hai.
