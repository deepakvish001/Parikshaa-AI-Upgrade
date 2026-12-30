**Ek function `share(old, workers)` likho jo kuch workers ke aane ya jaane ke baad bijli office ke partitions unme phir se baante, aur kam se kam partitions idhar-udhar kare.**

Sheher ki meter readings partitions me hain, jinke number 0 se shuru hote hain, har area ka ek. Har partition ko theek ek worker padhta hai. Jis worker ko naya partition milta hai, use pehle us partition ki saari purani readings load karni padti hain, isliye har move mehenga hai.

- `old` ek list hai: `old[p]` us worker ka naam hai jiske paas partition `p` tha, ya `None` agar kisi ke paas nahi tha.
- `workers` abhi maujood saare workers ke naamon ki list hai, alphabetical kram me, kam se kam ek.

`old` ke kuch naam `workers` me nahi bhi ho sakte: wo workers ja chuke hain. `workers` ke kuch naam `old` me nahi bhi ho sakte: unke paas kuch nahi tha, jaise wo abhi-abhi aaye hain. Ho sakta hai ki purana bantwara barabar na ho.

Utni hi lambi nayi list lautao: jagah `p` par us worker ka naam jiske paas ab se partition `p` hai. List honi chahiye

1. **balanced:** `workers` ke har worker ke partitions gino, unke bhi jinke paas 0 hain. Sabse badi aur sabse chhoti ginti me zyada se zyada 1 ka fark ho;
2. **sabse sasti:** saari balanced lists me iske moves sabse kam hon. Partition tab move hai jab uska naya worker `old[p]` ke barabar nahi hai, isliye jo partition kisi ke paas nahi tha, ya jiska worker ja chuka hai, wo hamesha move hai.

Kai lists sahi ho sakti hain. Program sirf moves ki ginti aur counts print karta hai, isliye koi bhi sahi list chalegi. `old` ya `workers` ko mat badlo.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `old` me Java aur JavaScript me `null` hai aur C++ me khaali string `""`.
- Java me `share` class `Sharing` ka static method hai.
