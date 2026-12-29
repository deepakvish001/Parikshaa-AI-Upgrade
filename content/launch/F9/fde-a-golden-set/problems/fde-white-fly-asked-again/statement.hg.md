Ek crop advice line apne naye AI helper ko kisaano ke 200 asli sawaalon par test karna chahti hai. Line chalane wali Meera ek export bhejti hai. Safed makkhi wale hafte mein ek hi sawaal chaalis baar aaya, yaani 200 mein se chaalis number ek hi jawab par tike hote.

**`keep_one(questions)` likho.** Har sawaal ek dict hai jismein `id`, `district` aur `text` hain. Wo sawaal lautao jo set mein rahenge, har alag sawaal ke liye ek.

Do sawaal ek hi hain jab **dono** baatein sahi hon:

- unka `district` barabar ho, kyunki salah district par tiki hoti hai;
- unke text mein wahi words usi kram mein hon. Words nikalne ke liye text ko small letters mein karo, `. , ? ! : ; - /` mein se har mark ko ek **space** bana do, aur spaces par split karo.

Har alag sawaal ke liye ek dict lautao: `id`, yaani jo sabse pehle aaya uski `id`, aur `asked`, yaani wo kul kitni baar aaya. Kram wahi rakho jismein sawaal pehli baar aaye. Jis sawaal mein ek bhi word nahi hai (kisaan ne sirf `???` bheja) use chhod do.
