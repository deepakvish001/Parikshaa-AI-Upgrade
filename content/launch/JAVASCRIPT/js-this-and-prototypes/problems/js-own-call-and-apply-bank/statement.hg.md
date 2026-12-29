**`Function.prototype.myCall(account, ...args)` aur `Function.prototype.myApply(account, list)` likho.**

- Dono function ko `this` = `account` ke saath chalate hain aur uska return wapas dete hain. Function ka throw kiya hua error caller tak pahunchna chahiye.
- `myCall` arguments ek ek karke leta hai. `myApply` unhe ek array mein leta hai; `list` `null` ho sakti hai, matlab koi argument nahi.
- Call ke baad account mein theek wahi fields hon jo pehle the. Koi field kho, badal ya bach na jaaye (`balance` ko function khud badal sakta hai). Kuch accounts mein field `fn` pehle se hai.
- Test ke dauraan `call`, `apply`, `bind` aur `Reflect.apply` hata diye jaate hain.

Counter functions likhe hue hain: `add` saari amounts balance mein daalta hai aur naya balance deta hai; `take` amounts ka sum nikalta hai, ya sum balance se zyada ho to throw karta hai; `count` batata hai ki use kitne arguments mile.
