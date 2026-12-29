Ek customs broker ko shipment ke saare kaagaz ek hi scan mein milte hain: invoice, packing list, certificate, ek ke peeche ek. Har kind ka apna prompt hai, isliye pehle har page ka kind pata hona chahiye. Pehla version page par kahin bhi *invoice* shabd dhoondhta tha. Proforma, jo sirf price ka offer hota hai, invoice maan liya gaya, aur duty galat amount par bhari gayi. Packing list ke saath bhi yahi hua, kyunki usme likha tha "as per invoice 4471".

**`kinds_of(pages, titles)` likho.** Page apni lines ki list hai. `titles` har kind ke liye uske title phrases deta hai, jaise `"proforma": ["proforma invoice", "price offer"]`. Har page ke liye ek kind wali list return karo, in rules se:

1. Page ka sirf **head** gina jaata hai: uski pehli teen lines jo khaali nahi hain.
2. Shabd milao. Capital ya small letters se fark nahi padta, aur jo letter ya digit nahi hai wo space maana jaata hai. Isliye `PACKING-LIST:` mein phrase `packing list` hai, par `invoiced` mein `invoice` nahi hai.
3. Head ki sabse upar wali line jisme koi phrase ho, wahi faisla karti hai. Usme kai phrases hon to **sabse lamba** jeetta hai. Do barabar lambe hon to jo zyada left mein hai wo jeetta hai.
4. Jis page ke head mein title nahi hai wo pichhle kaagaz ka agla page hai: uska kind pichhle page wala hai. Usse pehle koi page na ho to kind `unknown` hai.
