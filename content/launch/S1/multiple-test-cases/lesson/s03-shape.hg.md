Har multi-test program ka dhaancha ek jaisa hota hai:

```text
read t
repeat t times:
    read this case's input
    solve it
    print this case's answer
```

"t baar dohraao" likhne ke do aam tareeke hain:

- C++ me `while (t--)` (Java me `while (t-- > 0)`). Ye t jaanchta hai, phir use 1 se ghata deta hai: t = 3 ke saath ye 3, 2, 1 jaanchta hai (true) aur 0 par ruk jaata hai. Loop ke baad t -1 hota hai.
- `for (int tc = 1; tc <= t; tc++)`. Lamba, par pata rehta hai ki kaunsa case chal raha hai, `Case #2: 9` jaise output ke liye.

Udaharan 2 `for` wala tareeka use karta hai. Har case n deta hai aur phir n numbers; sabse bada chhaapo. Ek case ki har cheez loop body ke **andar** rehti hai: `n`, `best` aur `x` har round me naye bante hain. Code box ke input ke liye jawab `9`, `-5` aur `8` hain.

Is dhaanche se ek niyam nikalta hai: **poora case padho**, chahe jawab jaldi pata chal jaaye. Agar aadhe numbers ke baad andar wale loop se `break` kar diya, to baaki input me reh jaate hain, aur agla case unhe apna n samajh kar padhta hai.
