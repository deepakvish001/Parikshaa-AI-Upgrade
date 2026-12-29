`p` patients ke bills ke liye **do non-blocking methods likho**. Har jawab der se `CompletableFuture` mein aata hai:

- `desk.record(id)` ward code deta hai.
- `desk.bill(id, ward)` bill deta hai; record aane ke baad hi poochho.
- `desk.insurance(id)` cover deta hai.

Koi bhi exception se fail ho sakta hai, jiska message ek shabd ka reason hai.

`static CompletableFuture<String> line(Desk desk, int id)` record aur insurance **ek saath** poochta hai, aur inse complete hota hai:

- record fail ho to `no record: <reason>` (bill kabhi nahi poochte);
- bill fail ho to `bill failed: <reason>`;
- warna `pay x`: bill minus cover, `0` se kam nahi. Fail insurance matlab cover `0`.

Line tabhi complete ho jab insurance jawab de chuka ho aur record-aur-bill chain khatam ho; kabhi exception se nahi.

`static CompletableFuture<String> summary(List<CompletableFuture<String>> lines)` **saari** lines ke baad `paid a failed b total t` deta hai: `pay` se shuru lines, baaki lines, aur saare `x` ka jod.

**Koi method block nahi kar sakta** (adhoore future par `join` ya `get`): jawab dono methods ke return ke baad aate hain.
