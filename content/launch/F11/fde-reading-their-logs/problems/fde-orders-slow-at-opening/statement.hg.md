Ek stock broker ke yahan zyadatar orders 40 millisecond mein nikal jaate hain. Par har subah kuch orders seconds lete hain, aur traders chillate hain. Broker ka apna chart kehta hai: "Average mein risk check sabse zyada time leta hai." Isliye ek hafte se risk team ko daant pad rahi hai.

Average un bahut saare tez orders se banta hai. Sirf **dheeme** orders ko kisi ne alag se nahi dekha. Log mein har us step ka ek mark hai jo order **shuru** karta hai, time ke kram se, saare orders mile-jule:

`{"ms": 120, "order": 8841, "step": "risk"}`

- Order ek step mein apne **agle mark** tak rehta hai. Beech ka time us step ka hai jo shuru hua tha, uske baad wale ka nahi.
- Step `done` order ko khatam karta hai. `done` ke baad is order ka koi mark nahi hota.
- Order ek hi step se kai baar guzar sakta hai, jaise fail hui try ke baad phir `exchange`. Uske saare time ginte hain.
- Jis order ka `done` nahi hai, wo abhi kahin atka hua hai.

**`slow_parts(marks, limit)` likho.** Order **slow** hai agar wo done hai aur pehle mark se `done` tak use `limit` millisecond se **zyada** lage. Ek dict return karo:

- `slow`: kitne slow orders hain;
- `parts`: har us step ke liye jisse koi slow order guzra (`done` nahi), `{"step": ..., "ms": ...}`, saare slow orders ka kul time; sabse lamba pehle, barabar ho to step ke naam se. Kul 0 ho to wo bhi list mein aata hai;
- `hanging`: har us order ke liye jo done nahi hai, `{"order": ..., "step": ...}` uske aakhri mark ke step ke saath, order number se sort kiya hua.
