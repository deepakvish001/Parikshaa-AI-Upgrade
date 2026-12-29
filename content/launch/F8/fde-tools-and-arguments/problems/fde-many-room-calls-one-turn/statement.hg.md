**`plan_batches(tools, calls, limit)` likho: ek turn ki tool calls ko aise batches mein daalo jo ek saath chal sakein.**

Ek ek karke chalane par hotel ke guests intezaar karte the. Sab saath chalane par "guest ko shift karo" aur "cleaners ko bhejo" ek hi waqt chale, aur cleaners ek sote hue guest ke saamne khade the.

Ek batch ki calls saath chalti hain; agla batch tab shuru hota hai jab wo sab khatam ho jaayein.

- `calls` dicts hain jinme `"id"`, `"tool"` aur `"args"` hain.
- `tools` har tool ke naam ke liye batata hai ki wo kya `"reads"` aur kya `"writes"` karta hai: `[kind, argument]` jodon ki do lists. `["room", "to_room"]` matlab wo room jiska number `args["to_room"]` mein hai. Ye argument gayab ya `None` ho, ya jodi `["room", None]` ho, to tool is kind ki **saari** cheezon ko chhuta hai.

Do calls **takraati** hain agar wo ek hi cheez ko chhuti hain aur kam se kam ek use likhti hai. "Saare rooms" aur koi bhi ek room same cheez maane jaate hain.

Calls ko unke kram mein lo. Har ek us **sabse pehle** batch mein jaati hai jo

- har us batch ke baad aata hai jisme koi pehle wali takraane wali call hai, aur
- jisme ab tak `limit` se kam calls hain.

Aisa koi batch na ho to ant mein naya kholo.

**Batches ki list return karo, har batch call IDs ki list hai, calls ke kram mein.**
