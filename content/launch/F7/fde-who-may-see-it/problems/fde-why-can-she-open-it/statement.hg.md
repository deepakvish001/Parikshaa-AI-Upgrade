Managing partner ka phone aata hai: "Meera, ek intern, bank fraud case ki file kyun padh sakti hai?" Firm ki staff directory mein ek group ke members doosre groups bhi ho sakte hain: interns appeals team mein hain, appeals team litigation department mein hai. Kisi ko yaad nahi ki kisne kya kahan daala. Unhe jawab **aur raasta** dono chahiye.

**`explain(person, file, groups)` likho.** `{"open": ..., "way": [...]}` return karo.

- `groups` group ke naam se uske members tak le jaata hai: logon ke naam aur groups ke naam. Group ke naam `@` se shuru hote hain. Person kisi group **mein** tab hai jab wo uska member ho, ya uske kisi member group mein ho, chahe kitni bhi gehraai par.
- Directory pandrah saal se badh rahi hai. Do groups ek doosre ko rakh sakte hain. Member koi aisa group ho sakta hai jo ab `groups` mein nahi hai: aise group ke koi members nahi.
- `file` mein `readers` aur `walls` hain. Dono logon aur groups ke naamon ki lists hain. **Wall** unhe bahar rakhti hai jo kabhi doosre paksh ke liye kaam kar chuke hain.

Is kram mein tay karo:

1. Agar `walls` ka koi naam person khud hai, ya koi group jisme person hai, to file band hai: `"open": False`, aur `way` us naam tak ka raasta dikhata hai.
2. Warna, agar `readers` ka koi naam person khud hai, ya koi group jisme person hai, to file khuli hai: `"open": True`, aur `way` us naam tak ka raasta dikhata hai.
3. Warna band hai, aur `way` `[]` hai.

**Raasta** person se shuru hota hai aur list wale naam par khatam. Har kadam ek naam se us group tak jaata hai jisme wo **seedha** member hai: `["meera", "@interns", "@appeals"]`. Agar person ka apna naam list mein hai, to raasta `["meera"]` hai.

Sabse chhota raasta do. Kai raaste barabar chhote hon to wo do jo shuru se naam-dar-naam compare karne par sabse chhota hai, jaise Python texts ki lists compare karta hai.
