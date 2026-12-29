Chat ke private numbers ki jagah stand-ins rakho, text model ko jaane se pehle, aur model ki reply mein asli numbers wapas daalo.

Parivaar marriage hall ki chat mein ID aur card numbers bhejte hain, aur sab model ki company ko chala gaya. Hall ka `lowest_price` bhi gaya, aur helper ne ek guest ko bata diya.

**Class `Desk` likho**; ek object ek chat ke liye hai.

- `Desk(may_go)`: booking ke wo fields jo model dekh sakta hai.
- `prompt(booking, message)` **bhejne wala text lautata hai**: `may_go` ke har field ke liye, usi kram mein, jo booking mein hai aur jiski value `None` nahi hai, ek line `<field>: <value>`; phir guest ka message; sab `\n` se jude hue. **Is poore text mein** har private number ki jagah uska stand-in aata hai.
- `answer(reply)` **reply lautata hai** jisme stand-ins ki jagah asli numbers hain, waise jaise is chat mein pehli baar likhe gaye. Usme aisa stand-in ho jo tumne kabhi diya nahi, to `None` lautao.

Baayein se daayein padho. Har jagah par inme se jo pehla fit ho wo private number hai:

1. `card`: 16 digits, 4 ke chaar groups mein;
2. `id`: 12 digits, 4 ke teen groups mein;
3. `phone`: 10 digits, 5 ke do groups mein, pehla digit `6` se `9`; uske aage `+91` ho to wo number ka hissa hai.

Do groups ke beech, aur `+91` ke baad, kuch nahi, ek space ya ek hyphen hota hai. Theek pehle ya baad mein koi digit ho to wo private number nahi hai.

Stand-ins hain `[card 1]`, `[id 1]`, `[phone 1]`, `[phone 2]` aur aise hi: har kind 1 se ginta hai, chat mein pehli baar aane ke kram mein. Wahi number **poori chat** mein wahi stand-in rakhta hai, chahe kaise bhi likha ho: `98400 12345`, `9840012345` aur `+91-98400-12345` ek hi phone hai.
