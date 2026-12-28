Library mein itne notes hain ki har sawaal ke liye sab padhna bahut der leta hai. Isliye notes kamron mein rakhe jaate hain, aur ek sawaal ke liye sirf kuch kamre khole jaate hain.

Har note, har kamra aur har sawaal ek point hai: `d` whole numbers ki ek row. Do points ka gap har jagah ke farq ke squares ka sum hai.

- Note us kamre mein rehta hai jiska gap usse **sabse kam** hai. Koi kamra khaali bhi reh sakta hai.
- Sawaal ke liye wo `probe` kamre khulte hain jinka gap sawaal se sabse kam hai. Khaali kamra bhi khula hua gina jaata hai.
- Khule kamron ke saare notes **padhe** jaate hain. Helper padhe hue notes mein se sabse kam gap wale `k` notes deta hai, sabse paas wala pehle. `k` se kam notes padhe gaye hon to wo sab deta hai.
- **True** list mein saare notes mein se sabse kam gap wale `k` notes hain. Sawaal ka **catch** un true notes ki ginti hai jo helper ne diye.

Upar ke har chunaav mein gap barabar ho to chhota number (kamre ka ya note ka) pehle aata hai. Notes aur kamre 0 se gine jaate hain.

**`near_rooms(notes, rooms, asks, probe, k)` likho.** Pehle teen integer arrays hain, shape `(n, d)`, `(r, d)` aur `(q, d)`. Teen integer arrays return karo: `given`, shape `(q, k)`, note numbers ke saath, kam hon to ant mein `-1` bhara hua; `read`, shape `(q,)`, kitne notes padhe gaye; aur `catch`, shape `(q,)`. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai, har case ke `read / n` ke mean aur `catch / k` ke mean ke saath.
