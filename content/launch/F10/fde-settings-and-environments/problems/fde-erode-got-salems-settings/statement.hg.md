Hospital chain ek file mein **common** settings rakhti hai, aur har hospital ke liye ek chhoti file jisme sirf wahi hai jo wahan alag hai. Tumhara setup tool chhoti file ko common ke upar rakhta hai aur har hospital ki poori settings print karta hai, ek ke baad ek.

Jab tak list mein ek hi hospital tha, sab chalta tha. Jab se Salem ko Erode se pehle joda gaya, Erode ki Dr. Kauser batati hain ki unki screens par Salem ka naam aata hai aur unki pharmacy Salem ke time par band hoti hai, jabki Erode ki file mein aisa kuch nahi likha. Tool sirf Erode ke liye chalao to sab theek hai.

**`settings_for(common, own)` ko theek karo.** Ye har hospital ke liye ek baar call hota hai, hamesha usi `common` ke saath. Ise ye return karna hai:

- `common` ki har setting, aur jahan `own` mein value hai wahan hospital ki apni value.
- Value phir se ek dict ho sakti hai, yaani *section*. `own` ka section `common` ke section ke upar isi tarah rakha jaata hai, naam dar naam, chahe kitna bhi gehra ho. `common` mein wahan section na ho to use khaali maano.
- List poori ki poori badal jaati hai.
- `own` mein `null` (`None`) ka matlab hai ki is hospital mein ye setting hai hi nahi: result mein uska naam nahi hota.

**Na `common` badalna chahiye, na `own`.** Tool saare hospitals ki settings aakhri call ke baad hi print karta hai, aur phir khud `common` ko.
