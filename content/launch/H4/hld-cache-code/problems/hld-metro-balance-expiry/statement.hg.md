**Ek class `BalanceCache` likho jo station par metro card ke balance thodi der rakhe, aur unhe thode alag samay par expire hone de.**

Subah 9 baje hazaaron balance ek saath rakhe jaate hain. Agar sab ek saath expire hon, to database par sawaalon ki bahut badi lehar aayegi.

Program ek `BalanceCache(life, spread)` banata hai. `now` poore seconds me samay hai; wo kabhi peeche nahi jaata.

- `put(now, card, balance)` balance rakhta hai. Uska **end** `now + life + jitter(card, spread)` hai. Jo card pehle se hai, uska purana balance aur purana end hat kar naye aa jaate hain.
- `get(now, card)` balance lautata hai agar wo zinda hai, warna `None`. Balance tab tak zinda hai jab tak `now < end`; theek `end` wale second par wo mar chuka hai. `get` kabhi end ko nahi badalta. 0 ka balance asli balance hai, `None` nahi.
- `sweep(now)` har mare hue balance ko phenk deta hai aur unke cards ki list lautata hai: jiska end pehle, wo pehle; same end wale cards alphabetical order me. Kuch mara na ho to `[]` lautata hai.

Mare hue balance sirf `sweep` batata hai: agar kisi `get` ko mara hua balance mila, tab bhi agla `sweep` use list me dega. Agar `sweep` se pehle naye `put` ne mare hue ki jagah le li, to purana list me nahi aata.

`jitter(card, spread)` diya hua hai. Wo card ke naam ke har letter ke liye jagah × `ord(letter)` nikaal kar sabko jodta hai (jagah 1 se ginti hai), phir jod ko `spread + 1` se bhaag dekar remainder leta hai. Isliye ek card ko hamesha same jitter milta hai, 0 se `spread` tak.

**Java, C++ aur JavaScript me.**

- `None` ki jagah `get` Java (type `Integer`) aur JavaScript me `null` lautata hai, aur C++ me `nullopt` (type `optional<int>`).
- `sweep` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautata hai; `[]` matlab khaali list.
- Yahan alphabetical order ka matlab strings ka aam order hai: Java me `compareTo`, C++ aur JavaScript me `<`.
- `ord(c)` character ka code hai: Java aur C++ me khud `char` number ki tarah, JavaScript me `c.charCodeAt(0)`.
