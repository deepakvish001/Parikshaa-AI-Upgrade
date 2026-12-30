**Ek class `UdhaarBook` likho jo rakhe ki customers par kirana shop ka kitna udhaar hai, aur bijli jaane ke baad use disk se wapas laaye.**

Program shuru me khaali disk ke saath `UdhaarBook(disk)` banata hai, aur har baar bijli jaane ke baad phir se. Naya object sirf wahi jaanta hai jo disk par hai.

- `add(bill, name, amount)`: ek khule bill ki line. `amount` negative ho sakta hai (payment).
- `done(bill)`: bill poora hua; ab se uski lines ginti me aati hain.
- `owes(name)`: saare poore bills me is naam ke amounts ka jod lautao, koi na ho to `0`.

**Disk par.** Har `add` aur har `done` turant ek record likhta hai. Uska text `add <bill> <name> <amount>` ya `done <bill>` hai, aur record `<length>:<text>` hai, jahan `length` text ke characters ki ginti hai: `7:done 13`.

Disk ke paas `disk.append(record)`, `disk.read()` (saare records ki list, sabse purana pehle) aur `disk.cut(count)` (sirf pehle `count` records rakho) hain.

**Bijli jaane ke baad.** Sirf aakhri record phata ho sakta hai: uska ant gayab hota hai. Record poora hai agar usme `:` ho aur uske baad ginke utne hi characters hon jitna `length` hai. Shuru hote samay phata record disk se kaat do aur baaki saare records wahin rehne do.

Jis bill ka poora `done` record nahi, wo kabhi ginti me nahi aata. Uske records disk par rehte hain, aur uska number phir istemaal nahi hota.

**Java, C++ aur JavaScript me.**

- Record ek string hai. `disk.read()` Java me `List<String>`, C++ me `vector<string>` aur JavaScript me array lautata hai. Ye ek copy hai, isliye disk sirf `disk.append` aur `disk.cut` se badalti hai.
- `bill`, `amount` aur `owes` ka jawab numbers hain, Java aur C++ me `int`.
- C++: `Disk& disk` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
