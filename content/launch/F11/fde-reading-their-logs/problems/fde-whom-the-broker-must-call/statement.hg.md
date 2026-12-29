Market khulne ke baad ek stock broker ke order gateway ka aadha ghanta kharab gaya. Log mein 900 fail hui tries hain. Customer desk ke head ke paas chaar log aur chaar phone hain, aur wo tumse poochhte hain: "Hum **kise** phone karein, aur kaunse orders ke baare mein?"

Gateway ne har try ka ek record likha, time ke kram se:

`{"client": "AM-204", "order": 3, "result": "ok"}`

- `result` hota hai `"ok"`, `"refused"` ya `"timeout"`.
- Broker ka app usi order ko khud dobara try karta hai, isliye ek order ke kai records ho sakte hain.
- Order **pahunch gaya** agar uski kam se kam ek try `"ok"` hai. Us try se pehle ya baad kya hua, isse fark nahi padta.
- Har client ka app apne orders ko khud 1, 2, 3, … number deta hai. Isliye `AM-204` ka order 3 aur `BK-17` ka order 3 do alag orders hain.
- `client` `null` hota hai jab gateway ne khud ko test kiya. Ye records chhod do.

**`whom_to_call(tries)` likho.** Ek list return karo, jismein har us client ka ek dict ho jiska kam se kam ek order nahi pahuncha: `{"client": ..., "orders": [...]}`. `orders` mein un orders ke numbers hain, har ek ek baar, sabse chhota pehle.

Jis client ke sabse zyada orders kho gaye, wo pehle aata hai. Do clients barabar hon to chhota client code pehle (seedha string order).
