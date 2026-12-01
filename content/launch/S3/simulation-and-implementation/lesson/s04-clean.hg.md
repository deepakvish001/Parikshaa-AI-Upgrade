**Helper functions.** Jo niyam do baar use ho, ya jisme ek se zyaada shart ho, use apna chhota function do, jiska naam bataaye ki wo kya jawab deta hai:

- `canStand(r, c)`: kya cell grid ke andar hai aur deewar nahi?
- `nextState(s)`: 1 second baad ka state.
- `stepFrom(cell, dir)`: ring par 1 move ke baad wala cell.

Ab main loop checklist jaisa padhta hai: target nikaalo, `canStand` se poochho, phir chalo ya bump gino. Boundary check 1 jagah rehta hai, to usme bug ek hi baar theek hota hai.

C++ me `main` ke andar lambda sabse chhota helper hai. `[&]` grid aur uske size ko reference se capture karta hai, to lambda ko unke liye parameters nahi chahiye:

```
auto inside = [&](int r, int c) { return r >= 0 && r < rows && c >= 0 && c < cols; };
```

Java me ek `static` method likho aur grid aur uske size `static` fields me rakho.

**Saaf naam.** `rows`, `cols`, `turn` aur `firstSeen` me `n`, `m`, `t` aur `f` se kuch akshar zyaada lagte hain, par ye grid ki sabse aam galti rokte hain: rows aur columns ki adla-badli.

> **Note:** Directions ko data ki tarah likho. 2 arrays `dr` aur `dc` aur 4 directions par 1 loop me galti ki 1 hi jagah hai, 4 copy kiye `if` blocks ki jagah.
