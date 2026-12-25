Hospital har visit kuch counters se banata hai, aur bill un sab se guzarta hai. Har counter ek class hai, aur program chune hue counters se ek nayi class banata hai.

**Classes `Desk`, `Lab`, `Scan`, `Pharmacy`, `Insurance` aur `Tax` likho.** Har ek mein method `total(log)` hai jo rupaye return karta hai.

- `Desk` common parent hai. Wo list `log` mein `Desk` jodta hai aur 100 return karta hai.
- `Lab`, `Pharmacy`, `Insurance` aur `Tax` `Desk` ke children hain. `Scan` `Lab` ka child hai.
- Har child `<Name>+` jodta hai, **method order ki agli class** se amount leta hai, `<Name>-` jodta hai, aur naya amount return karta hai.
- Mile amount `x` se naya amount: `Lab` `x + 300`, `Scan` `x + 500`, `Pharmacy` `x + 150`, `Insurance` `x - x // 5`, `Tax` `x + x // 10`.

Tumhare child ke baad koi bhi doosra counter aa sakta hai, isliye wo nahi jaan sakta ki agla kaun hai.
