Har raat Shabnam ka program museum ke changes state portal tak le jaata hai: "kal raat se jo update hua wo do". Zyada tar chalta hai. Par jis din 40 objects ek click se naye room mein bheje gaye, us ke baad kuch objects portal tak pahunche hi nahi.

**`pull_changes(client, mark)` likho.** `mark` wo hai jo pichhla run chhod gaya: `{"time": "2026-11-03T18:05:00Z", "nos": ["A-7", "A-9"]}`. `time` se **pehle** ka sab ho chuka hai, aur **theek** `time` ke changes mein se `nos` wale objects ke ho chuke hain. Usi second mein kuch aur bhi save hue ho sakte hain, pichhle run ke dekh lene ke baad.

`client.changed(since, skip)` ek call karta hai. Ye wo saare objects leta hai jinka `updated_at` `since` ya uske baad ka hai, `updated_at` aur phir `no` se sort karke, pehle `skip` chhodta hai, aur agle kuch list mein lautata hai, jaise `{"no": "A-7", "updated_at": "2026-11-03T18:05:00Z"}`. Kitne bhejne hain ye server tay karta hai. Khaali list ka matlab kuch baaki nahi.

- Server `50` se bada `skip` mana kar deta hai. Ek raat mein hazaaron objects badal sakte hain, par ek hi time par zyada se zyada 50.
- Har object list mein ek baar hai, apne aakhri change ke saath. `nos` ka jo object baad mein **phir** badla, wo wahan naye time ke saath hai, aur naya change hai.
- Times hamesha upar wale roop mein hain, isliye unhe text ki tarah compare kar sakte ho. Tumhare padhte waqt kuch nahi badalta.

Do cheezein return karo, `changed, new_mark`:

- `changed`: har us change ka `no` jo abhi nahi hua, server ke kram mein, har ek ek baar;
- `new_mark`: `time` sabse baad ka time jo tumhe pata hai, aur `nos` us time par ho chuke saare objects. Agar koi change purane `time` ke baad ka nahi, to purana `time` aur purane `nos` rakho, aur naye jodo.

Function ke aas paas ka program server ban jaata hai aur dono print karta hai, `nos` sort karke.
