Model aksar ek hi turn mein kai tools maangta hai, aur har ek mein lagbhag do second lagte hain. Helper unhe ek ek karke chalata tha, aur guests baarah second intezaar karte the. Phir ek saathi ne sabko ek saath chala diya. Saturday ko "guest ko 204 se shift karo" aur "cleaners ko 204 bhejo" ek hi waqt chale, aur cleaners ek sote hue guest ke saamne khade the.

**`plan_batches(tools, calls, limit)` likho.** Batches ki list return karo, har batch call IDs ki list hai. Ek batch ki calls saath chalti hain; agla batch tab shuru hota hai jab wo sab khatam ho jaayein.

`calls` dicts hain jinme `"id"`, `"tool"` aur `"args"` hain. `tools` har tool ke naam ke liye batata hai ki wo kya `"reads"` aur kya `"writes"` karta hai: `[kind, argument]` jodon ki do lists. Jaise `["room", "to_room"]` ka matlab hai: wo room jiska number `args["to_room"]` mein hai. Agar ye argument gayab ya `None` hai, ya jodi `["room", None]` hai, to tool is kind ki **saari** cheezon ko chhuta hai.

Do calls **takraati** hain agar wo ek hi cheez ko chhuti hain aur kam se kam ek use likhti hai. Do reads kabhi nahi takraate. "Saare rooms" aur koi bhi ek room same cheez maane jaate hain.

Calls ko unke kram mein lo. Har call us **sabse pehle** batch mein jaati hai jo

- har us batch ke baad aata hai jisme koi pehle wali takraane wali call hai, aur
- jisme ab tak `limit` se kam calls hain.

Aisa koi batch na ho to ant mein naya kholo. Batch ke andar IDs calls ke kram mein hote hain.
