Pata karo ki har job kitne units leta hai, aur kis minute mein jaata hai.

Ek election office apne khareede hue units se kam texts bhejta hai, phir bhi service kehti hai **limit reached**. Service calls nahi, **units** ginti hai:

- **status** poochne ka 1 unit lagta hai.
- **text** ke har part ka 1 unit lagta hai. Agar har character plain hai (ASCII, `ord(c) < 128`), to 160 characters tak ek part hai, aur usse lamba text 153 ke parts mein katta hai. Agar ek bhi character plain nahi, jaise `₹` ya Hindi ka letter, to 70 characters tak ek part hai, aur usse lamba text 67 ke parts mein katta hai. Aakhri part chhota ho sakta hai. Characters `len` ki tarah gino.
- **voice** call mein har shuru hue 30 seconds ke 5 units lagte hain: 30 second ke 5, aur 31 second ke 10.

**`plan_minutes(jobs, per_minute)` likho.** Jobs aise hain:

- `{"kind": "status"}`
- `{"kind": "text", "text": "..."}`
- `{"kind": "voice", "seconds": 45}`

Rules:

1. Jobs apne kram mein jaate hain. Minute 1 se shuru karo.
2. Job chalu minute mein jaata hai agar uske units abhi wahan aa jaate hain. Warna agla minute chalu ho jaata hai, apne saare units ke saath. Koi job pehle ke minute mein wapas nahi jaata.
3. Jis job ki keemat `per_minute` se zyada hai, wo kabhi nahi ja sakta. Uske units nahi lagte, aur chalu minute waisa hi rehta hai.

**Har job ke liye `[units, minute]` ki list return karo**, aur jo kabhi nahi ja sakta uske liye `[units, None]`.
