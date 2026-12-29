Ek bakery chain chai ki tapri, offices aur hotels ko bhi maal deti hai. Har ek ka mahine ka account hota hai, aur ant mein bill.

**Customer ne kya dekha.** "Station wali chai ki tapri ko aisa bill mila jisme chaalis croissant hain. Usne kabhi croissant dekha bhi nahi. Wo hotel ne mangwaye the, aur hotel ke bill mein tapri ke bun hain. Kisne kitna **paisa diya**, ye hamesha sahi hota hai, sirf lines galat hain. Hamne ek test customer ke saath try kiya, wahan sab chalta hai."

**Class `Accounts` ko** aise kaam **karna chahiye**. Wo `welcome` ke saath banti hai, yaani wo lines jinse har account shuru hota hai, jaise crates ka deposit.

- `open(who)` account kholta hai: welcome lines, aur kuch paisa nahi diya gaya.
- `add(who, item, qty, paise)` pieces jodta hai, har ek `paise` ka. Account mein is item ki line ho to uski quantity badhti hai; na ho to ant mein nayi line aati hai.
- `change(who, item, qty)` ek line ki quantity set karta hai, welcome line ki bhi. `qty` 0 ho to line hat jaati hai. Aisi line na ho to kuch nahi hota.
- `pay(who, paise)` payment likhta hai.
- `bill(who)` bill lautata hai, ek dict jisme `who`, `lines`, `total`, `paid` aur `due` hai, aur account ko `open` ki tarah phir se shuru karta hai.

Ek account ke saath jo ho, wo **kisi doosre account ko, baad mein khule kisi account ko, aur diye ja chuke kisi bill ko nahi badalta**.

Program chalta hai. **Galti dhoondo aur `Accounts` ko theek karo.**
