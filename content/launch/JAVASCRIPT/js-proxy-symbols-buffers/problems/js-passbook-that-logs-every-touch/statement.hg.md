Bank jaanna chahta hai ki account object ke saath kya kya hota hai.

**`watched(account, log)` likho.** Ye `account` ka ek view return karta hai jo account jaisa hi chalta hai, aur view par hone wale har action ke liye array `log` mein ek string push karta hai:

- `name` padhna: `get name`
- `name` mein `value` likhna: `set name value ok`, ya account write mana kare to `set name value no`
- `name` delete karna: `del name ok`, ya account mana kare to `del name no`
- `name in view` poochhna: `has name yes` ya `has name no`

Method `account.deposit(x)` `this` se `balance` aur `visits` padhta aur badalta hai. Jab ye view par call ho, to wo read aur write bhi view par actions hain aur log hone chahiye. Account ke kuch fields locked hain: wo write ya delete mana karte hain.
