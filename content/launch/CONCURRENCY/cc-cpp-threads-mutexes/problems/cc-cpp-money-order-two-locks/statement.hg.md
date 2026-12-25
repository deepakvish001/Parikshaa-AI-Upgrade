Ek district mein `n` post offices hain. Har ek apna cash ek `Office` object mein rakhta hai, jiska apna lock hai. Do clerks ek hi waqt kaam karte hain: ek office `a` se office `b` ko paisa bhejta hai, doosra `b` se `a` ko.

**Function `void sendMoney(Office& from, Office& to, long long amount)` likho.** Ye `amount` rupaye `from` se `to` mein le jaata hai. Clerks ki timing kuch bhi ho, ye kabhi atakna nahi chahiye.

`Office` se tumhe `from.lock` milta hai (standard lock guards ke saath chalta hai) aur `from.add(x)`, jo cash mein `x` jodta hai (ye negative bhi ho sakta hai). `add` tabhi call karo jab **dono** offices ke locks ek saath tumhare paas hon. Balance zero se neeche ja sakta hai: head office bhar deta hai. Agar `from` aur `to` ek hi office hain, to kuch mat badlo aur kuch call mat karo.

Program har clerk-jodi ke baad dono balances print karta hai. Zaroori locks ke bina `add` call hua to wo `UNSAFE` print karta hai. Agar clerks ek doosre ko hamesha ke liye rok dein, to wo `STUCK` print karta hai.
