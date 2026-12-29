Scan ke har page ke liye batao ki wo kis kind ke kaagaz ka hai, pages ke upar likhe titles se.

Customs broker ko shipment ke saare kaagaz ek hi scan mein milte hain. Pehla version page par kahin bhi *invoice* shabd dhoondhta tha, isliye usne proforma ko, jo sirf price ka offer hai, invoice maan liya.

**`kinds_of(pages, titles)` likho.** Page apni lines ki list hai. `titles` har kind ke liye uske title phrases deta hai, jaise `"proforma": ["proforma invoice", "price offer"]`.

1. Page ka sirf **head** gina jaata hai: uski pehli teen lines jo khaali nahi hain.
2. Shabd milao. Capital ya small letters se fark nahi padta, aur jo letter ya digit nahi hai wo space maana jaata hai. Isliye `PACKING-LIST:` mein phrase `packing list` hai, par `invoiced` mein `invoice` nahi hai.
3. Head ki sabse upar wali line jisme koi phrase ho, wahi faisla karti hai. Usme kai phrases hon to **sabse lamba** jeetta hai, lambai characters mein, spaces ke saath. Do barabar lambe hon to jo zyada left mein hai wo jeetta hai.
4. Jis page ke head mein title nahi hai, uska kind pichhle page wala hai. Usse pehle koi page na ho to kind `unknown` hai.

**Har page ke liye ek kind wali list return karo.**
