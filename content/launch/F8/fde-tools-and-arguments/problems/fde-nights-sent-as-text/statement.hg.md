**`repair_arguments(types, args)` likho: galat type ke arguments theek karo, par tabhi jab unke matlab mein koi shak na ho.**

Hotel ka model aksar `"nights": "2"` bhejta hai, yaani text, jabki tool ko number 2 chahiye. Python ke apne conversions se `2.9` nights maangne wale guest ka bill 2 ka bana, aur `"false"` haan ban gaya.

`types` ek dict hai, field se `"integer"`, `"string"` ya `"boolean"` tak; `args` ki har field usme hai. Jiska type pehle se sahi hai wo waisi hi rehti hai. Sirf ye repairs hote hain:

- `integer` banana: `0` se `9` tak ke digits ka text, aage zyada se zyada ek `-` aur aas paas kitne bhi spaces (`" 2 "`, `"-1"`, `"07"`), ya aisa decimal number jo poora ho (`3.0`);
- `string` banana: integer, apne digits mein likha hua (`204` ban jaata hai `"204"`);
- `boolean` banana: `true` aur `false` text, kisi bhi capital letters mein, aas paas kitne bhi spaces ke saath.

Baaki sab refuse hota hai: `"2.0"`, `"1,000"`, `"1_000"`, `"two"`, `None`, boolean ki jagah `1`, integer ya string ki jagah boolean.

**`{"args": ..., "changed": [...], "refused": [...]}` return karo:** sahi aur theek ki hui fields apni values ke saath, theek ki hui fields ke naam, aur refuse ki hui fields ke naam. Refuse hui field `"args"` mein nahi hoti. Lists ka kram kuch bhi ho sakta hai.
