**Ek class `Healthy` likho jo bus pass office ke bimaar servers ko baari me se hataye, theek hone par wapas laaye, aur har request ke liye ek server chune.**

Program ek `Healthy(names, n, m)` banata hai: `names` servers ki list hai. Shuru me saare servers **in** hain, aur baari pehle server par hai.

`check(name, ok)` ek server ke ek health check ka result laata hai. Achhe jawab par `ok` `True` hai aur bure par `False`.

- Jo server **in** hai wo lagataar `n` bure jawab ke baad **out** hota hai. Achha jawab ye ginti 0 kar deta hai.
- Jo server **out** hai wo lagataar `m` achhe jawab ke baad wapas **in** hota hai. Bura jawab ye ginti 0 kar deta hai.
- Aise har badlaav ke baad us server ki ginti 0 se shuru hoti hai. Doosre servers ke results se is ginti ko fark nahi padta.

`pick()` ek request ke liye server lautata hai. Jis server par baari hai wahan se shuru karo aur list me aage badho, aakhri ke baad pehla, jab tak koi in server na mile. Uska naam lautao; baari phir **list me theek uske baad wale server** par hoti hai, chahe wo in ho ya out. `check` baari ko kabhi nahi hilata.

**Jab saare servers out hon, `pick()` aise chalta hai jaise sab in hon:** jis server par baari hai use lautata hai aur baari ko 1 aage badhata hai. Isse kisi server ka state ya ginti nahi badalti.

**Java, C++ aur JavaScript me.**

- `names` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array hai.
- `ok` achhe jawab par `true` aur bure jawab par `false` hai.
