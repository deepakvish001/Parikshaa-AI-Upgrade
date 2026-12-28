Ek tuition centre apne chat group se seekhna chahta hai. Har link alag hota hai aur shayad hi do baar aata hai, aur ek smiley paanch characters mein rakha ho sakta hai. Isliye har link `<url>` word ban jaata hai aur har smiley `<emoji>` word.

**Step 1, links.** Baayein se daayein padho. Link wahan shuru hota hai jahan `http://`, `https://` ya `www.` ho, capital ya small letters mein, word ke beech mein bhi. Wo agle space ya text ke ant tak chalta hai, beech mein kuch bhi ho, smiley bhi. Phir uske **ant** ke `.` `,` `!` `?` marks ek ek karke text ko wapas diye jaate hain. Agar shuru wale hisse ke baad kuch na bache to wo link nahi hai aur waisa hi rehta hai.

**Step 2, smileys**, bache hue text mein. Ye code points (hexadecimal, dono kinare shaamil) **emoji points** hain: `1F300` se `1F64F`, `1F680` se `1F6FF`, `1F900` se `1F9FF`, `2600` se `27BF`.

- Ek **unit** ek emoji point hai aur uske theek baad aane wale saare `FE0F` aur skin tone points (`1F3FB` se `1F3FF`).
- Ek **smiley** ek unit hai, aur jab tak agla point joiner `200D` ho aur uske theek baad ek aur unit ho, ye dono bhi usi mein aate hain.

Hamesha sabse lamba smiley lo. Saath saath rakhe do smileys do hain. Jis skin tone se pehle koi unit nahi, wo khud emoji point hai, isliye apna unit shuru karta hai. Jo `FE0F` ya `200D` kisi smiley ka hissa nahi, wo text mein rehta hai.

**`mask_chat(text)` likho.** Teen cheezein return karo: naya text, badle gaye links ki ginti aur badle gaye smileys ki ginti.

Input aur output mein seedhe keyboard se bahar ka character apne code point se curly brackets mein likha hota hai, jaise `{1F602}`. Function ke aas paas ka program use asli character banata hai aur wapas bhi, isliye `text` mein asli characters hote hain.
