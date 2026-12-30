**Ek class `Toppers` likho jo state exam ke sabse achhe marks page by page dikhaye, aur district servers se kam se kam rows mangwaye.**

Har district ek shard hai jiske paas apni rows hain, marks ke hisaab se pehle se sorted, sabse zyada pehle. Program saare shards ki list ke saath ek `Toppers(shards)` banata hai, aur phir har page ke liye `more(k)` call karta hai.

Shard ke saath tum sirf `shard.next()` kar sakte ho. Wo shard ki agli row lautata hai, yaani pair `(name, marks)`, ya `None` jab shard me koi row na bachi ho. Lautayi gayi har row **1 row moved** gini jaati hai; `None` ginti me nahi aata. Shard wahi row dobara kabhi nahi deta.

`more(k)` poore state ki agli `k` rows `(name, marks)` ki list me lautata hai, sabse achhi pehle. Wo wahin se aage badhta hai jahan pichhla page khatam hua. `k` se kam rows bachi hon to utni hi lautao; ek bhi na bachi ho to khaali list lautao.

State list ka kram:

- Zyada marks pehle aate hain.
- Barabar marks par us shard ki row pehle aati hai jo `shards` me pehle hai.
- Ek hi shard me barabar marks wali rows shard ke kram me rehti hain.

**Rows moved.** Har page ke baad program print karta hai ki ab tak kitni rows move hui. Ye wo sabse chhoti ginti honi chahiye jisse ab tak ke saare pages pakke hon. Jo row tumne nahi dekhi, uske marks shard ke kram ke andar kuch bhi ho sakte hain; ye mat maano ki marks ki koi upri limit hai. Isliye kisi row ke liye `next()` zaroorat se pehle kabhi call mat karo, page ke ant me bhi nahi.

**Java, C++ aur JavaScript me.**

- Java aur C++: har row ek `Row` hai, jisme `name` aur `marks` hain. Shard me row na bache to `next` `null` (Java) ya `nullopt` (C++) lautata hai.
- JavaScript: har row ek array `[name, marks]` hai. Shard me row na bache to `next` `null` lautata hai.
