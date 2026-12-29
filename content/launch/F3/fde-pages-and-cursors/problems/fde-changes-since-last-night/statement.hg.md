Wo har change laao jo pichhle run ne abhi nahi sambhala, aur agle run ke liye mark return karo.

Har raat ek program museum ke changes state portal tak le jaata hai. Jis din bahut se objects ek click se naye room mein bheje gaye, us ke baad kuch objects portal tak pahunche hi nahi.

**`pull_changes(client, mark)` likho.** `mark` wo hai jo pichhla run chhod gaya: `{"time": "2026-11-03T18:05:00Z", "nos": ["A-7", "A-9"]}`. `time` se **pehle** ka sab ho chuka hai. **Theek** `time` ke changes mein se sirf `nos` wale objects ke hue hain: usi second mein kuch aur bhi save hue ho sakte hain, pichhle run ke dekh lene ke baad.

`client.changed(since, skip)` ek call karta hai. Ye wo saare objects leta hai jinka `updated_at` `since` ya uske baad ka hai, `updated_at` aur phir `no` se sort karke, pehle `skip` chhodta hai, aur agle kuch list mein lautata hai, jaise `{"no": "A-7", "updated_at": "2026-11-03T18:05:00Z"}`. Kitne, ye server tay karta hai. Khaali list ka matlab kuch baaki nahi.

- Server `50` se bada `skip` mana kar deta hai. Hazaaron objects badal sakte hain, par ek hi time par zyada se zyada 50.
- Har object list mein ek baar hai, apne aakhri change ke saath. `nos` ka jo object baad mein **phir** badla, wo wahan naye time ke saath hai, aur naya change hai.
- Times hamesha upar wale roop mein hain, isliye unhe text ki tarah compare karo. Tumhare padhte waqt kuch nahi badalta.

**Do cheezein return karo, `changed, new_mark`:**

- `changed`: har us change ka `no` jo abhi nahi hua, server ke kram mein, har ek ek baar;
- `new_mark`: `time` sabse baad ka time jo tumhe pata hai, aur `nos` us time par ho chuke saare objects. Agar koi change purane `time` ke baad ka nahi, to purana `time` aur purane `nos` rakho, aur naye jodo.
