## Idea

Do alag lists ye nahi batati ki **kisne** badla. Showroom ka number naya hai ya workshop ka? Record par likha time bhi madad nahi karta, kyunki naya village poore record ko "naya" bana deta hai, uske purane phone ko bhi. Isi tarah 300 purane numbers wapas aaye. Madad karti hai ek **teesri value: jab dono ek jaise the tab kya tha**. Jo usse alag hai, usi ne field badla hai.

## Kadam-dar-kadam

**1. Ek field, teen values.** Showroom ke liye `a`, workshop ke liye `b`, aur `base`:

| | Matlab |
|---|---|
| `a === b` | Dono ek jaise, base kuch bhi kahe |
| `a === base` | Sirf workshop ne badla |
| `b === base` | Sirf showroom ne |
| inme se koi nahi | Dono ne: ab is field ke liye customer ka rule chahiye |

Pehli line pehli hi honi chahiye. Kabhi jawab kho jaane ke baad dono sides pehle se sahi hoti hain, aur tab kuch likhna nahi hai.

**2. Pehle jama karo, phir har record par ek write.** Comparison sirf `toShowroom` aur `toWorkshop` bharta hai. Tab naye phone aur naye village wala kisaan ek hi call leta hai.

**3. Base write ke baad badalta hai.** Mana hone par `change` throw karta hai, isliye uske baad ki lines sirf success par chalti hain. Fail hua to purana base rehta hai, aur agla sync wahi fark phir paata hai. **Fail writes ki alag list nahi chahiye: fark hi list hai.**

**4. Conflict base ko nahi chhoota.** Agar aap "abhi ke liye" showroom ka naam base me rakh do, to lagta hai ki sirf workshop ne badla, aur agla sync kisi se pooche bina showroom par likh deta hai.

**5. Naye records.** Pehle wahi phone dhoondho, us kisaan ke liye jo isi hafte dono counters par gaya. Aise bane pair ka base khaali hai, isliye har fark rules ke paas jaata hai, jaisa hona chahiye. Har `add` ke turant baad memory save karo.

**6. Ek waqt me ek sync.** Ek saath do ho to dono ko wahi kisaan bina pair ke dikhta hai, aur dono use add karte hain. Ek process ke liye sync ke aage ek promise kaafi hai.

## Aam galtiyan

- Ek field badla aur poora record copy kar diya: doosri side ka naya village gaya.
- Phone ko hamesha ke liye key maan lena. Badalta to wahi field hai. Wo pair dhoondhne ke liye ek baar use hota hai; uske baad ids chalti hain.
- Conflicts log karna aur suljhaana kabhi nahi. Jis list ko koi khaali nahi kar sakta, use jaldi hi koi padhta nahi.

## Ant me kya bolna hai

Agar hamara process `add` aur `save` ke beech mar jaaye, to kisaan bina pair ke reh jaata hai. Agla sync use phone se paa leta hai, isliye koi do baar nahi banta. Aur pehla sync main sirf **kaagaz par** chalata: ek bhi record badalne se pehle customer ko dikhata ki kya-kya likha jaayega.

[[code-tabs]]
