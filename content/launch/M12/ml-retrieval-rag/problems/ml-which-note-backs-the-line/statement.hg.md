Ek answer har line ke peeche notes cite karta hai. Check karo ki cited notes line ko support karte hain ya nahi, sabse chhota support set dhundho, aur citations ko score do.

**`check_answer(weights, notes, lines, cites, need)` likho.**

- `weights`, shape `(v,)`: har word ka whole-number weight.
- `notes`, boolean, shape `(m, v)`: kya note `i` mein word `w` hai?
- `lines`: integer arrays ki list, har line ke word ids.
- `cites`: integer arrays ki list, har line ke peeche cite kiye alag-alag note ids, khaali bhi ho sakti hai.

Line ka weight uske **alag** words ke weights ka jod hai. Notes ka set kisi word ko **cover** karta hai agar us set ka koi note us word ko rakhta ho. Set line ko **back** karta hai agar

$$100 \cdot \text{covered weight} \ge \text{need} \cdot \text{line weight}$$

Weight 0 wali line ko har set back karta hai, khaali set bhi.

Har line ke liye:

- `backed`: 1 agar uske cited notes milkar use back karte hain, warna 0.
- `ids`: **saare** `m` notes mein se chuna **sabse chhota set** jo use back kare, badhti list. Us size ke kai sets hon to jis pehli jagah do lists alag hon, wahan chhota id jeetta hai. Saare notes milkar bhi back na karein to `None`.

**Recall** = cited notes se backed lines / saari lines. **Precision** = **useful** citations / saari citations, citations na hon to 0. Citation useful hai agar uski line cited notes se backed hai, aur ya to wo note akela line ko back karta hai, ya uske bina baaki cited notes back nahi karte.

**Return karo** `(backed, ids)` pairs ki list, phir precision, phir recall. Inputs ko mat badalna.
