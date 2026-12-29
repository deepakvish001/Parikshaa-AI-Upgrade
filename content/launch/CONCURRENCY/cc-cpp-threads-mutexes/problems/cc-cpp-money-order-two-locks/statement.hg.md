Har post office apna cash ek `Office` object mein rakhta hai, apne lock ke saath. Do clerks ek saath kaam karte hain: ek office `a` se `b` ko paisa bhejta hai, doosra `b` se `a` ko.

**Function `void sendMoney(Office& from, Office& to, long long amount)` likho.** Ye `amount` rupaye `from` se `to` mein le jaata hai. Timing kuch bhi ho, kabhi atakna nahi chahiye.

- `Office` se `from.lock` (standard lock guards ke saath chalta hai) aur `from.add(x)` milta hai, jo cash mein `x` jodta hai (negative bhi).
- `add` tabhi call karo jab **dono** offices ke locks ek saath tumhare paas hon.
- Balance zero se neeche ja sakta hai: head office bhar deta hai.
- `from` aur `to` ek hi office hon to kuch mat badlo aur kuch call mat karo.

Program har clerk-jodi ke baad dono balances print karta hai. Locks ke bina `add` call par `UNSAFE`. Clerks ek doosre ko hamesha rok dein to `STUCK`.
