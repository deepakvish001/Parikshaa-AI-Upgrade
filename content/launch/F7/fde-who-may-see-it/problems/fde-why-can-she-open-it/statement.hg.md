**`explain(person, file, groups)` likho: batao ki person file khol sakta hai ya nahi, aur groups se hokar raasta dikhao.**

Law firm ke partner poochhte hain ki ek intern bank fraud ki file kyun padh sakti hai. Staff directory mein groups doosre groups ke members ho sakte hain, aur kisi ko yaad nahi ki kisne kya kahan daala.

- `groups` group ke naam se uske members tak le jaata hai: logon aur groups ke naam. Group ke naam `@` se shuru hote hain. Person kisi group **mein** tab hai jab wo uska member ho, ya uske kisi member group mein ho, chahe kitni bhi gehraai par.
- Do groups ek doosre ko rakh sakte hain. Koi member group `groups` mein na bhi ho: uske koi members nahi.
- `file` mein `readers` aur `walls` hain, dono logon aur groups ke naamon ki lists. **Wall** logon ko bahar rakhti hai.

Is kram mein tay karo:

1. Agar `walls` ka koi naam person khud hai, ya koi group jisme wo hai, to file band hai: `"open": False`, aur `way` us naam tak jaata hai.
2. Warna, agar `readers` ka koi naam person khud hai, ya koi group jisme wo hai, to khuli hai: `"open": True`, aur `way` us naam tak jaata hai.
3. Warna band hai, aur `way` `[]` hai.

**Raasta** person se shuru hota hai aur list wale naam par khatam. Har kadam ek naam se us group tak jaata hai jisme wo **seedha** member hai: `["meera", "@interns", "@appeals"]`. Person ka apna naam list mein ho to raasta `["meera"]` hai.

Sabse chhota raasta do. Kai barabar chhote hon to wo do jo shuru se naam-dar-naam compare karne par sabse chhota hai, jaise Python texts ki lists compare karta hai.

**`{"open": ..., "way": [...]}` return karo.**
