Hotel ke helper ke peeche wala model aksar `"nights": "2"` bhejta hai, yaani text, jabki booking tool ko number 2 chahiye. Model se dobara poochhne mein har baar ek second lagta hai, isliye ek saathi ne tool ke aage Python ke apne conversions laga diye. Phir jis guest ne `2.9` nights maangi thi uska bill 2 ka bana, aur breakfast ka `"false"` haan ban gaya.

**`repair_arguments(types, args)` likho.** `types` ek dict hai, field se `"integer"`, `"string"` ya `"boolean"` tak, aur `args` ki har field usme hai. Value ko tabhi theek karo jab uske matlab mein koi shak na ho. Jiska type pehle se sahi hai wo waisi hi rehti hai. Sirf ye repairs hote hain:

- `integer` banana: `0` se `9` tak ke digits ka text, aage zyada se zyada ek `-` aur aas paas kitne bhi spaces (`" 2 "`, `"-1"`, `"07"`), aur aisa decimal number jo poora ho (`3.0`);
- `string` banana: integer, apne digits mein likha hua (`204` ban jaata hai `"204"`);
- `boolean` banana: `true` aur `false` text, kisi bhi capital letters mein, aas paas kitne bhi spaces ke saath.

Baaki sab refuse hota hai: `"2.0"`, `"1,000"`, `"1_000"`, `"two"`, `None`, boolean ki jagah `1`, integer ya string ki jagah boolean.

`{"args": ..., "changed": [...], "refused": [...]}` return karo: sahi aur theek ki hui fields apni values ke saath, theek ki hui fields ke naam, aur refuse ki hui fields ke naam. Refuse hui field `"args"` mein nahi hoti. Lists ka kram kuch bhi ho sakta hai.
