Har alag sawaal ko ek baar rakho, aur gino ki wo kitni baar poochha gaya.

Crop advice line apne AI helper ko kisaano ke asli sawaalon par test karti hai. Safed makkhi wale hafte mein ek hi sawaal chaalis baar aaya, yaani chaalis number ek hi jawab par tike hote.

**`keep_one(questions)` likho.** Har sawaal ek dict hai jismein `id`, `district` aur `text` hain.

Do sawaal ek hi hain jab **dono** baatein sahi hon:

- unka `district` barabar ho;
- unke text mein wahi words usi kram mein hon.

Words nikalne ke liye text ko small letters mein karo, `. , ? ! : ; - /` mein se har mark ko ek **space** bana do, aur spaces par split karo. Jis sawaal mein ek bhi word nahi hai (jaise `???`) use chhod do.

Ek list **return karo** jismein har alag sawaal ke liye ek dict ho, usi kram mein jismein wo pehli baar aaye:

- `id`: jo sabse pehle aaya uski `id`;
- `asked`: wo kul kitni baar aaya.
