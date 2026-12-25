Railway booking window ek counter `box[0]` rakhta hai. Ek visit us par `try`, `catch`, `finally` chalati hai, aur plan `t c f` batata hai ki har hissa kaise khatam hota hai.

**`static int visit(int[] box, int t, int c, int f, int a, int b, StringBuilder log)` likho.** Ise theek yahi karna hai, Java ke order mein.

- `try` hissa: `log` mein `T` jodo, `box[0]` mein `a` jodo. Phir `t = 0` normal khatam, `t = 1` counter return karta hai, `t = 2` `IllegalStateException` throw karta hai.
- `catch` hissa, us exception ke liye: `C` jodo, `box[0]` ko 2 se multiply karo. Phir `c = 0` normal khatam, `c = 1` counter return, `c = 2` dobara throw.
- `finally` hissa: `F` jodo, `box[0]` mein `b` jodo. Agar `f = 1`, to counter return karo.
- Poore statement ke baad: `A` jodo, `box[0]` mein 1 jodo aur counter return karo.

Program return hui value print karta hai, ya exception `visit` se bahar jaaye to `error`, phir aakhri counter aur log.
