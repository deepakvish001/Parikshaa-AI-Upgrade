Chat line mein har link ko `<url>` aur har emoji ko `<emoji>` se badlo.

**Step 1, links.** Left se right padho. Jahan `http://`, `https://` ya `www.` ho (chhote ya bade letters, word ke beech bhi) wahan link shuru hota hai aur agle space ya text ke end tak chalta hai, smileys samet. Phir uske **end** ke marks `.` `,` `!` `?` ek ek karke text ko wapas. Shuru wale hisse ke baad kuch na bache to wo link nahi, waisa hi rehta hai.

**Step 2, smileys**, bache text mein. **Emoji points** (hex, ends samet): `1F300` se `1F64F`, `1F680` se `1F6FF`, `1F900` se `1F9FF`, `2600` se `27BF`.

- **Unit** ek emoji point aur uske theek baad ke saare `FE0F` aur skin tone points (`1F3FB` se `1F3FF`) hai.
- **Smiley** ek unit hai, aur jab tak agla point joiner `200D` ho jiske theek baad doosra unit ho, wo dono bhi usme.

Hamesha sabse lamba smiley lo. Saath saath do smileys do hain. Bina pehle unit ka skin tone khud emoji point hai aur apna unit shuru karta hai. Akela `FE0F` ya `200D` rehta hai.

**`mask_chat(text)` likho.** Naya text, links ki ginti aur badle smileys ki ginti return karo.

Input aur output mein plain keyboard ke bahar ka character curly brackets mein code point se likha hai, jaise `{1F602}`. Program convert karta hai, to `text` mein asli characters hain.
