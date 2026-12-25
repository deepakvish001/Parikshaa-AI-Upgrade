Hospital ke discharge counter par `p` patients apne bill ka wait kar rahe hain. Har jawab der se aata hai, `CompletableFuture` ke roop mein:

- `desk.record(id)` patient ka ward code deta hai.
- `desk.bill(id, ward)` bill deta hai. Ise ward code chahiye, to ise record aane ke baad hi pooch sakte hain.
- `desk.insurance(id)` insurance cover deta hai. Ise kuch nahi chahiye.

Inmein se koi bhi exception se fail ho sakta hai, jiska message ek shabd ka reason hai.

**Do methods likho.**

`static CompletableFuture<String> line(Desk desk, int id)` inse complete hota hai:

- record fail ho to `no record: <reason>` (tab bill kabhi nahi poochte);
- bill fail ho to `bill failed: <reason>`;
- warna `pay x`, jahan `x` bill minus cover hai, par `0` se kam nahi. Fail hua insurance cover `0` mana jaata hai.

Ye record aur insurance **ek saath turant** poochta hai. Line tabhi complete hoti hai jab insurance jawab de chuka ho aur record-aur-bill wali chain khatam ho chuki ho. Wo kabhi exception se complete nahi hoti.

`static CompletableFuture<String> summary(List<CompletableFuture<String>> lines)` **saari** lines ke baad `paid a failed b total t` se complete hota hai: `pay` se shuru hone wali lines, baaki lines, aur saare `x` ka jod.

**Koi method block nahi kar sakta** (adhoore future par `join` ya `get` nahi): jawab dono methods ke return hone ke baad hi aate hain. Methods ke aas paas ka program likha hua hai.
