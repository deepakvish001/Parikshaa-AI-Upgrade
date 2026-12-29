Dhoondo ki slow orders ka time kaunse steps mein jaata hai.

Ek stock broker ke yahan zyadatar orders 40 millisecond mein nikal jaate hain, par har subah kuch seconds lete hain. Dosh risk team ko milta hai, kyunki average mein unka check sabse lamba hai. Sirf **slow** orders ko kisi ne alag se nahi dekha.

**`slow_parts(marks, limit)` likho.** `marks` mein har us step ka ek mark hai jo order **shuru** karta hai, time ke kram se, saare orders mile-jule:

`{"ms": 120, "order": 8841, "step": "risk"}`

- Order ek step mein apne **agle mark** tak rehta hai. Wo time us step ka hai jo shuru hua tha.
- Step `done` order ko khatam karta hai; uske baad uska koi mark nahi.
- Order ek step dobara kar sakta hai, jaise fail hui try ke baad `exchange`. Uske saare time ginte hain.
- Jis order ka `done` nahi hai, wo abhi atka hua hai.

Order **slow** hai agar wo done hai aur pehle mark se `done` tak use `limit` millisecond se **zyada** lage.

**Ek dict return karo:**

- `slow`: slow orders ki ginti;
- `parts`: slow orders ke har step ke liye (`done` nahi), `{"step": ..., "ms": ...}`, saare slow orders ka kul time, 0 ho tab bhi; sabse lamba pehle, phir step ke naam se;
- `hanging`: har us order ke liye jo done nahi hai, `{"order": ..., "step": ...}` uske aakhri mark ke step ke saath, order number se sort kiya hua.
