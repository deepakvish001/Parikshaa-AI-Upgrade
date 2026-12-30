**Ek class `Hedger` likho jo machhli pakadne wali naavon ke liye tide ki height laaye, aur pehla server dheema ho ya fail ho to doosre server se pooche.**

Program saare sawaalon ke liye ek `Hedger(port)` banata hai; ek saath kai sawaal khule ho sakte hain. Wo ye call karta hai:

- `ask(name)`: ek naav ka naya sawaal hai.
- `ring(name)`: `ask(name)` ke baad `delay` ms beet gaye. Ye call **hamesha** aati hai, ek baar, chahe sawaal khatam ho chuka ho.
- `answer(name, copy, height)`: copy 1 ya 2 ka jawab aaya. `height` poora number hai, ya `None` agar ye copy fail hui. **0 ek achha jawab hai.**

Tum `port` se kaam karte ho:

- `port.send(name, copy)` copy 1 pehle server ko, ya copy 2 doosre server ko bhejta hai.
- `port.cancel(name, copy)` ek copy ko rokta hai.
- `port.finish(name, height)` naav ko height batata hai, ya `None` agar height nahi mili.

**Har sawaal ke niyam**

1. Copy 1 turant bhejo.
2. Copy 2 tab bhejo jab `ring` aaye aur copy 1 ne jawab na diya ho. Copy 1 usse pehle fail ho jaaye, to copy 2 usi pal bhejo, `ring` ka intezaar kiye bina. Koi copy dobara mat bhejo.
3. Pehla achha jawab jeetta hai. Jo copy nahi jeeti (1 ho ya 2), agar wo bheji ja chuki hai aur uska jawab nahi aaya, to pehle use cancel karo; phir finish karo. Aur kuch cancel mat karo.
4. Ek copy fail ho aur baaki wali ka jawab abhi aana ho, to uska intezaar karo. Dono fail ho jaayein, to `None` se finish karo.
5. Har sawaal ko theek ek baar finish karo. Uske baad uski saari calls chhod do.

**Kai cheezein ek hi pal ho jaayein,** to program pehle copy 1 ka `answer`, phir copy 2 ka `answer`, phir `ring` call karta hai. Cancel sirf us pal ke baad aane wale jawab rokta hai: dono copies ek hi pal achha jawab dein, to copy 1 jeetti hai, copy 2 cancel hoti hai, aur uska jawab phir bhi tum tak aata hai.

**Java, C++ aur JavaScript me.**

- Java: `height` ek `Integer` hai; `None` yahan `null` hai, `answer` me bhi aur `port.finish(name, null)` me bhi.
- C++: `height` ek `optional<int>` hai; `None` yahan `nullopt` hai, `answer` me bhi aur `port.finish(name, nullopt)` me bhi. Height 0 bhi sahi jawab hai, isliye `height` ko hi check karo, `*height` ko nahi.
- JavaScript: `None` yahan `null` hai. Height 0 bhi sahi jawab hai, isliye `height === null` se check karo, `!height` se nahi.
- C++: `Port& port` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
