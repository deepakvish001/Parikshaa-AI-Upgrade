Us function ko theek karo jo hospital ki apni settings ko common settings ke upar rakhta hai.

Ek chain ek file mein **common** settings rakhti hai, aur har hospital ke liye ek chhoti file jisme sirf wahi hai jo wahan alag hai. Jab se Salem ko Erode se pehle joda gaya, Erode ki Dr. Kauser ko apni screens par Salem ka naam aur band hone ka time dikhta hai, jabki Erode ki file mein aisa kuch nahi. Tool sirf Erode ke liye chalao to sab theek hai.

**`settings_for(common, own)` ko theek karo.** Ye har hospital ke liye ek baar call hota hai, hamesha usi `common` ke saath. **Ise return karni hai** `common` ki har setting, aur jahan `own` mein value hai wahan hospital ki apni value:

- Value phir se ek dict ho sakti hai, yaani *section*. `own` ka section `common` ke section ke upar isi tarah rakha jaata hai, naam dar naam, chahe kitna bhi gehra ho. `common` mein wahan section na ho to use khaali maano.
- List poori ki poori badal jaati hai.
- `own` mein `null` (`None`) ka matlab hai ki is hospital mein ye setting hai hi nahi: result mein uska naam nahi hota.

**Na `common` badalna chahiye, na `own`.** Tool saare hospitals ki settings aakhri call ke baad hi print karta hai, aur phir khud `common` ko.
