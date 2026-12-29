**Ek class `PermitService` likho jo ek ward ke parking permits deti hai, aise store par jo kabhi-kabhi fail hota hai.**

Program **har** call ke liye naya `PermitService(store)` banata hai, isliye jo yaad rakhna hai wo store me hi hona chahiye:

- `store.read(key)` us key ki value lautata hai, ya `None`; keys strings hain. Ek call me zyada se zyada 4 reads.
- `store.write(changes)` keys se values ka ek dict leta hai aur use poora ek saath save karta hai, ya kuch nahi.

`write` se `StoreDown` aa sakta hai: ya to kuch save nahi hua, ya sab save hua aur sirf jawab kho gaya. Tum fark nahi bata sakte. Error ko bahar jaane do; dobara koshish mat karo. App baad me wahi request dohrata hai.

Isliye kuch badalne wali call theek 1 `write` karti hai. Kuch na badalne wali call ek bhi nahi.

`now` din ka number hai aur kabhi peeche nahi jaata. Din `now` par `days` dino ke liye diya permit tab tak valid hai jab tak din `now + days` se kam hai; din `now + days` par wo khatam hai. Ek plate ka ek samay par zyada se zyada ek valid permit hota hai.

**`issue(now, request, plate, days)`** inme se jo pehle fit ho wo lautata hai:

1. Is `request` id par pehle permit diya ja chuka hai: agar `plate` aur `days` tab wale hi hain to usi permit ki id lautao, warna `"mismatch"`. Ye hamesha lagu hai, chahe permit khatam ya cancel ho chuka ho.
2. Plate ka valid permit `P7` hai: `"already P7"` lautao.
3. Naya permit do aur uski id lautao. Ids `"P1"`, `"P2"`, `"P3"` aage isi tarah hain, beech ka koi number nahi chhootta: permit save nahi hua to uska number agle permit ko milta hai.

Sirf wahi request yaad rehti hai jise permit mila. `already` ya `mismatch` lautane par kuch save nahi hota. Jis request ko ab tak sirf `already` mila hai, wo dobara aaye to use nayi request ki tarah dekho.

**`check(now, plate)`** plate ke valid permit ki id lautata hai, ya `"none"`.

**`cancel(now, permit)`** valid permit ko turant khatam karta hai aur `"cancelled"` lautata hai; plate ko usi din naya permit mil sakta hai. Permit hai hi nahi, khatam hai ya pehle se cancel hai, to `"not valid"` lautata hai. Isliye jo `cancel` save ho gaya par jiska jawab kho gaya, wo dohrane par `"not valid"` lautata hai.
