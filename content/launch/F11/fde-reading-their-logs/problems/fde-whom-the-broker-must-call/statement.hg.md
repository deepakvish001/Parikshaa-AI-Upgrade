Un clients ki list banao jinke orders kabhi nahi pahunche, un orders ke numbers ke saath.

Ek stock broker ke order gateway ka aadha ghanta kharab gaya: 900 fail hui tries. Customer desk par sirf chaar log hain, aur wo poochhte hain: "**Kise** phone karein, aur kaunse orders ke baare mein?"

**`whom_to_call(tries)` likho.** `tries` mein har try ka ek record hai, time ke kram se:

`{"client": "AM-204", "order": 3, "result": "ok"}`

- `result` hota hai `"ok"`, `"refused"` ya `"timeout"`.
- App order ko khud dobara bhejta hai, isliye ek order ke kai records ho sakte hain.
- Order **pahunch gaya** agar uski kam se kam ek try `"ok"` hai, pehle ya baad kuch bhi hua ho.
- Har client apne orders ko khud 1, 2, 3, … number deta hai. Isliye `AM-204` ka order 3 aur `BK-17` ka order 3 alag hain.
- `client` `null` hota hai jab gateway ne khud ko test kiya. Ye records chhod do.

**Ek list return karo**, jismein har us client ke liye `{"client": ..., "orders": [...]}` ho jiska koi order nahi pahuncha. `orders` mein un orders ke numbers hain, har ek ek baar, sabse chhota pehle.

Jiske sabse zyada orders khoye wo pehle; barabar hon to chhota client code pehle (seedha string order).
