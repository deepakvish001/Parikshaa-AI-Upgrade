Purani aur nayi mapping unhi rows par chalao aur dikhao ki **kya alag niklega**.

Ek jewellery company ke staff ne Diwali se ek hafta pehle sabse bade karkhane ki mapping badli. Use chalu karne ki himmat kisi mein nahi.

**`compare_mappings(old, new, rows)` likho.** Mapping ek dict hai, hamare field se rule tak. `run(mapping, row)` diya hua hai: wo ek dict lautata hai, har field se uski value tak, jo text, whole number ya `null` hai. Rows ke number 1 se hain.

`null` aur `""` **koi value nahi** hain. Do results ek jaise hain jab dono mein value nahi, ya jab wo barabar hain. Text `"12"` aur number `12` barabar nahi; `0` ek value hai. Dono mappings wale field ke results jis row mein alag hon, wo row hai:

- `lost`: sirf purana version value deta hai;
- `gained`: sirf naya deta hai;
- `other`: dono dete hain, par alag.

**Ek dict return karo:**

- `added` aur `gone`: jo fields sirf `new` mein hain, aur jo sirf `old` mein, alphabetical kram mein;
- `harmless`: dono mein maujood fields jinka rule badla par har row mein result ek jaisa hai, alphabetical kram mein;
- `changed`: har us field ke liye jisme koi row alag hai, ek dict jisme `field`, ginti `lost`, `gained` aur `other`, aur ek example: `row`, `before`, `after`.

Example wo pehli row hai jiski value **lost** hui, warna pehli alag row, values waisi jaisi `run` ne di. `changed` ko sabse zyada `lost`, phir sabse zyada alag rows, phir field ke naam se sort karo.
