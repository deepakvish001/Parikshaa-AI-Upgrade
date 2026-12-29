Diwali mein ek hafta bacha hai. Jewellery company ke staff ne apne sabse bade karkhane ki mapping badli hai: nau rules ab alag dikhte hain. Use chalu karne ki himmat kisi mein nahi. Tum rules par behas nahi karte. Dono versions ko kal ki rows par chalate ho aur dikhate ho ki **kya alag niklega**.

**`compare_mappings(old, new, rows)` likho.** Mapping ek dict hai, hamare field se rule tak. `run(mapping, row)` diya hua hai: wo ek dict lautata hai, mapping ke har field se uski value tak, jo text, whole number ya `null` hai. Row number 1 se shuru hote hain.

`null` ya `""` ka matlab hai **koi value nahi**. Do results ek jaise hain jab dono mein koi value nahi, ya jab wo barabar hain; text `"12"` aur number `12` barabar nahi hain, aur number `0` ek value hai. Jo field dono mappings mein hai, uski jis row ke results ek jaise nahi, wo inme se ek hai:

- `lost`: purana version value deta hai aur naya nahi;
- `gained`: sirf naya version value deta hai;
- `other`: dono value dete hain, par alag.

Ek dict return karo:

- `added` aur `gone`: jo fields sirf `new` mein hain, aur jo sirf `old` mein, alphabetical kram mein;
- `harmless`: dono mein maujood wo fields jinka rule badla gaya par har row mein result ek jaisa hai, alphabetical kram mein;
- `changed`: baaki har us field ke liye jisme kam se kam ek row alag hai, ek dict jisme `field`, ginti `lost`, `gained` aur `other`, aur ek example: `row`, `before` aur `after`. Example wo pehli row hai jiski value **lost** hui; aisi koi na ho to pehli alag row. Uski dono values waisi hi likho jaisi `run` ne di.

`changed` ko sabse zyada `lost`, phir kul sabse zyada alag rows, phir field ke naam se sort karo.
