**Ek class `Feed` likho jo handloom sarees ke photo app ke feeds rakhe.** Chhote account ka post followers ki lists me likha jaata hai. Bade account ka post ek hi baar likha jaata hai, aur padhne wale use le aate hain.

Program ek `Feed(limit)` banata hai. Naam strings hain, post ids integers. Har naye post ki id pehle ke saare posts se badi hoti hai, isliye badi id matlab naya.

- `follow(person, maker)` aur `unfollow(person, maker)`: kisi ko dobara follow karna, ya jise follow nahi karte use chhodna, kuch nahi badalta. Dono kuch nahi lautate. Koi khud ko follow nahi karta, na apne posts dekhta hai.
- `post(maker, pid)`: utne followers gino jitne maker ke post karte waqt hain.
  - **`limit` se kam:** post **push** hota hai. `pid` ko har follower ki list me likho. Kitni lists me likha, wo ginti lautao.
  - **`limit` ya zyada:** post **kept** hota hai. `pid` ko sirf maker ki apni list me likho. `0` lautao.
- `delete(pid)`: post ab se saare feeds se gayab hai. `True` lautao. Aisa post kabhi tha hi nahi, ya pehle hi delete ho chuka, to `False`.
- `page(person, before, size)`: post ids ki list lautao, sabse naya pehle.

**Vyakti ko kya dikhta hai.** Post vyakti ke feed me tab hai jab teeno baatein sach hon:

1. Wo is vyakti ko push hua tha, ya wo kept post hai. Kept post use bhi dikhta hai jisne baad me follow kiya. Push hua post baad me follow karne wale ko nahi milta.
2. Vyakti uske maker ko **abhi** follow karta hai. `unfollow` ke baad maker ke posts chhup jaate hain. Naye `follow` ke baad pehle push hue posts phir dikhte hain.
3. Wo delete nahi hua.

Post jaise likha gaya, waisa hi rehta hai, chahe followers ki ginti baad me badle.

**Pages.** Sirf `before` se **chhoti** ids lo; `before = 0` matlab sabse naye se shuru. Unme se sabse nayi `size` ids lautao. Page me `size` se kam ids tabhi aati hain jab dikhane layak aur post bacha hi na ho; chhupe aur delete hue posts nahi gine jaate. App ek page ki aakhri id ko agle page ka `before` banata hai.

**Java, C++ aur JavaScript me.**

- C++ me `delete` language ka apna word hai, isliye yeh method `remove` hai. Java aur JavaScript me yeh `delete` hi hai.
- `page` Java me `List<Integer>`, C++ me `vector<int>` aur JavaScript me numbers ka array lautata hai.
