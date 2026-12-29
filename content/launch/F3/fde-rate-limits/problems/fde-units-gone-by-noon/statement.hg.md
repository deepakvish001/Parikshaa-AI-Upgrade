Ek election office likhta hai: "Humne 100 units per minute liye hain. Hum minute mein 40 texts bhejte hain, phir bhi service kehti hai **limit reached**. Zara dekhiye." Tum dekhte ho: kuch notice lambe hain, kuch Hindi mein hain, aur beech mein script voice calls karti hai aur purane texts ka status poochti hai. Service calls nahi, **units** ginti hai:

- **status** poochne ka 1 unit lagta hai.
- **text** ke har part ka 1 unit lagta hai. Agar har character plain hai (ASCII, `ord(c) < 128`), to 160 characters tak ek part hai, aur usse lamba text 153 ke parts mein katta hai. Agar ek bhi character plain nahi, jaise `₹` ya Hindi ka letter, to 70 characters tak ek part hai, aur usse lamba text 67 ke parts mein katta hai. Aakhri part chhota ho sakta hai. Characters `len` ki tarah gine jaate hain.
- **voice** call mein har shuru hue 30 seconds ke 5 units lagte hain: 30 second ke 5, aur 31 second ke 10.

Jobs apne kram mein hi jaane chahiye. **`plan_minutes(jobs, per_minute)` likho.** Pehle minute 1 bharo. Job chalu minute mein jaata hai agar uske units abhi wahan aa jaate hain; warna agla minute chalu ho jaata hai, apne saare units ke saath. Koi job kabhi pehle ke minute mein wapas nahi jaata.

Jis job ki keemat `per_minute` se zyada hai, wo kabhi accept nahi ho sakta. Use koi minute nahi milta, uske units nahi lagte, aur chalu minute waisa hi rehta hai.

Har job ke liye `[units, minute]` ki list return karo, aur jo kabhi nahi ja sakta uske liye `[units, None]`. Jobs aise hain:

- `{"kind": "status"}`
- `{"kind": "text", "text": "..."}`
- `{"kind": "voice", "seconds": 45}`
