Post office mein ek hi franking machine hai. Speed post wale aur ordinary post wale do alag queues mein rukte hain. Ek waqt par ek hi insaan machine use karta hai.

**Class `Franker` likho**, `Franker(ReentrantLock lock, int k)` ke saath, `lock` ke **do** `Condition` use karke. Constructor mein speed post wala pehle banao, ordinary wala doosra.

- `void enter(boolean speed) throws InterruptedException` tab return karta hai jab machine caller ko mil jaaye. Free ho aur koi ruka na ho to turant. Warna caller apni kind ki condition par await karta hai.
- `void leave()` machine use karne wala call karta hai. Koi ruka ho to machine seedha unmein se ek ko jaati hai; naya aane wala beech mein ghus nahi sakta.

**Kise milti hai:** speed post pehle. Par jab lagaataar `k` speed post log **ordinary ke rukte hue** chune ja chuke hon, to agla chunaav ordinary insaan ka hota hai aur ginti phir se shuru hoti hai. Jab chunaav ke waqt koi ordinary ruka na ho, ya ordinary chuna jaaye, tab bhi ginti `0` ho jaati hai.

Class ke aas paas ka program likha hua hai.
