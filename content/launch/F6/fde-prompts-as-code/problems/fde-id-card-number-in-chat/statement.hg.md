Parivaar chat mein sab kuch bhej dete hain: dulhan ka ID number, card number, teen phone numbers. Ye sab prompt ke saath model ki company ko chala gaya, aur poori booking bhi, hall ka `lowest_price` bhi. Phir ek guest ne helper se poocha, "Aap kam se kam kitna loge?" Usne bata diya.

**Jo model kabhi dekhta nahi, wo bata bhi nahi sakta.** Class `Desk` likho; ek object ek chat ke liye hai.

- `Desk(may_go)`: `may_go` booking ke un fields ki list hai jo model dekh sakta hai.
- `prompt(booking, message)` bhejne wala text lautata hai. `may_go` ke har field ke liye, usi kram mein, jo booking mein hai aur jiski value `None` nahi hai, ek line `<field>: <value>`; in lines ke baad guest ka message; sab `\n` se jude hue. Phir **is poore text mein** har private number ki jagah uska stand-in aata hai.
- `answer(reply)`: model ki reply mein stand-ins ho sakte hain. Reply lautao jisme unki jagah asli numbers hon, har ek waisa jaisa is chat mein pehli baar likha gaya tha. Agar usme aisa stand-in hai jo tumne kabhi diya nahi, to `None` lautao: wo model ne khud banaya hai.

Text baayein se daayein padho. Har jagah par inme se jo pehla fit ho wo private number hai:

1. `card`: 16 digits, 4 ke chaar groups mein;
2. `id`: 12 digits, 4 ke teen groups mein;
3. `phone`: 10 digits, 5 ke do groups mein, pehla digit `6` se `9`; uske aage `+91` ho sakta hai, aur tab wo number ka hissa hai.

Do groups ke beech, aur `+91` ke baad, kuch nahi, ek space ya ek hyphen hota hai. Theek pehle ya theek baad mein koi digit ho to wo private number nahi hai.

Stand-in hai `[card 1]`, `[id 1]`, `[phone 1]`, `[phone 2]` aur aise hi: har kind 1 se ginta hai, us kram mein jisme numbers chat mein pehli baar aate hain. Wahi number **poori chat** mein wahi stand-in pata hai, chahe doosri tarah likha ho: `98400 12345`, `9840012345` aur `+91-98400-12345` ek hi phone hai.
