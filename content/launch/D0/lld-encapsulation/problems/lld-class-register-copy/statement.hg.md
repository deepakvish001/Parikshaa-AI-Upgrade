**`ClassRegister` class likho**, jo class ke naam kram se rakhti hai aur bahar se badli nahi ja sakti, us insaan se bhi nahi jo uski di hui list ko edit kare.

`ClassRegister()` khaali shuru hota hai.

- `add(name)` naam aakhir mein likhta hai aur `true` deta hai. Naam pehle se ho to `false` deta hai aur kuch nahi badalta.
- `remove(name)` naam kaat deta hai aur `true` deta hai. Naam na ho to `false` deta hai. Baad wale naam ek jagah upar aa jaate hain. Jo naam dobara juda, wo aakhir mein jaata hai.
- `rollNumber(name)` naam ki abhi ki jagah deta hai, `1` se ginkar, ya `0` agar naam nahi hai.
- `names()` register ke kram mein naamon ki list deta hai.

**`names()` se mili list caller ki hai.** Tumhari class ke aas paas ka program usme naam jodta hai aur usse naam hataata hai, isliye wo aisi list ho jo edit ho sake. Uske edits se na register badle, na wo jo `names()` agli baar dega. Aur pehle di hui list register ke badalne par na badle.

Python mein `rollNumber` ka naam `roll_number` hai. Java mein `names()` ek `List<String>` deta hai, C++ mein `vector<string>`, JavaScript mein array.
