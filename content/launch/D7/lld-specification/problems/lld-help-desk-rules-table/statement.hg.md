**`RuleTable` class likho, jo text ki lines se rules padhe aur bataye ki ticket kaun lega.** Office har hafte apne rules badalta hai, aur uske liye koi program badalna nahi chahta.

Do cheezein di hui hain. `Ticket` ke paas `has(field)` hai, jo batata hai ki ticket mein wo field hai ya nahi, aur `get(field)`, yaani uska number. `Operator` interface mein ek method hai, `holds(value, number)`, jo true ya false deta hai.

Rule ek line hai: `name priority person`, aur phir ek bhi nahi ya zyada shartein, har ek teen words ki, `field operator number`. Jaise `vip 50 manager plan is 3 age least 2`.

- `RuleTable()` mein koi rule nahi hota aur wo koi operator nahi jaanta.
- `addOperator(word, operator)`: ab se line mein is word ka matlab ye operator hai. Agar word pehle se pata hai, to naya operator uski jagah leta hai, **baad mein load hone wali lines ke liye**. Jo rules load ho chuke hain wo wahi operator rakhte hain jiske saath load hue the.
- `load(text)` ek line padhta hai aur ek word deta hai:
  - `refused` jab line ka koi operator pata na ho. Table waisi hi rehti hai.
  - `replaced` jab is naam ka rule table mein ho. Purana rule hat jaata hai, aur naya abhi load hua maana jaata hai.
  - `added` baaki har baar.
- `decide(ticket)` fit hone wale rules mein **sabse oonchi priority** wale rule ka person deta hai, ya `nobody` jab koi fit na ho. Priority barabar ho to jo rule pehle load hua tha wo jeetta hai.

Rule tab fit hota hai jab uski saari shartein sahi hon. Shart tab sahi hai jab ticket mein field ho aur `holds`, ticket ki value aur shart ke number ke saath call hone par, true de. Jo field ticket mein nahi hai, uski shart fail hoti hai, operator koi bhi ho. Bina shart wala rule hamesha fit hota hai.

Program ke paas do tables hain, `a` aur `b`, aur saare operators uske apne hain. Python mein method ka naam `add_operator` hai.
