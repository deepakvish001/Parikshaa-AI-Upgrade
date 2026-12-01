Kendriya Vidyalaya ki Diwali rangoli pratiyogita ke liye Meera har border pattern ko ek chhote code me likhti hai. Ek lowercase letter ek rangeen bindu hai. Ek block `k[...]` ka matlab hai "brackets ke andar ka pattern, lagaatar `k` baar". Blocks nested ho sakte hain.

Jaise, `2[ab]c` decode hokar `ababc` banta hai, aur `3[x2[yz]]` decode hokar `xyzyzxyzyzxyzyz`.

Codes chhote hain, par decode hue patterns vishaal ho sakte hain: `999[999[999[a]]]` me hi lagbhag `10^9` bindu hain. Judges ek-ek bindu check karna chahte hain. Har code `s` aur position `p` ke liye, **decode hue pattern ka `p`-va character print karo** (1 se ginkar), ya `-` agar decode hue pattern me `p` se kam characters hain.

Code ke niyam:

- Isme lowercase letters, digits aur brackets `[` aur `]` hain, koi space nahi.
- Ek number `k` (1 se 999 tak, aage zero nahi, ek se zyada digit bhi ho sakte hain, jaise `12` ya `100`) hamesha `[` se theek pehle aata hai.
- Har `[` ek `]` se band hota hai, aur koi block kabhi khaali nahi hota.

Ek function `kthChar(s, p)` (Python aur C me: `kth_char`) likho jo character lautaye. Decode hua pattern mat banao: wo `10^18` se lamba ho sakta hai. Blocks das hazaaron levels gehre nested ho sakte hain, isliye stack use karo, recursion nahi. Lambaiyan nikaalte waqt, `2 · 10^18` ya usse badi har lambai ko bas `2 · 10^18` ki tarah rakho: har `p` zyada se zyada `10^18` hai, to itna kaafi hai.
