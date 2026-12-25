Festival team kuch templates se bahut saare banners chhapti hai. Template mein slots hote hain jaise `{chief}`: ek opening brace, ek ya zyada small English letters, ek closing brace. Tumhe ek `Map` milta hai jo slot ke naam se wahan aane wale words batata hai.

**`fillBanner(template, values)` likho jo naya banner text return kare.**

- Jis slot ka naam `values` mein hai, wo apne words se badal jaata hai, **har baar** jab wo aaye.
- Jis slot ka naam `values` mein nahi hai, wo braces ke saath waise hi rehta hai.
- Words **bilkul jaise hain waise** daale jaate hain. Unme `$` ya `{...}` bhi ho sakta hai; us text ko dobara nahi dekha jaata.
- Jo slot nahi hai (jaise `{ day }` ya `{Day}`) wo waise hi rehta hai.
