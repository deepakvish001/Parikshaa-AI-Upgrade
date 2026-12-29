Wo hissa banao jo har client ke tokens rakhta hai aur ek client ki rows kabhi doosre ko nahi dikhata.

Ek dukaan ki maalkin ne accounting firm ke page par apni cash book kholi aur use doosri dukaan ki bikri dikhi. Har client apni permission khud deta hai, aur do clients ka naam ek hi hai.

**`LedgerDesk` class likho.** Ye ek baar banti hai, `LedgerDesk(signin, api, clock)`, aur saare clients ke kaam aati hai.

- `signin.new_token(client_id, scope)` `None` lautata hai jab ye client hume permission nahi deta; warna `{"token": …, "expires_in": …, "client": …}`. `client` us client ki ID hai jisne asal mein permission di. Wo koi aur ho sakta hai: do dukaan wala maalik doosri dukaan ke naam se signed in ho sakta hai.
- `api.get(path, token)` `{"status": …}` lautata hai, aur status `200` ke saath `"client"` bhi, yaani data kiska hai, aur `"rows"`.
- `clock.now()` seconds mein time deta hai.

**`fetch(client, scope, path)`**: `client` `{"id": "C104", "name": "Sharma Traders"}` hai; sirf ID sabki alag hoti hai. **Rows return karo, ya neeche likha word ya number.**

1. Rakha hua token phir se sirf usi client **aur** usi scope ke liye use karo, aur tabhi tak jab `60` second se zyada zindagi bachi ho. Warna sign in karo. Jo token abhi aaya hai use karo, chahe uski zindagi kitni bhi chhoti ho.
2. Sign in `None` de to `"no permission"` lautao. Uska `client` hamara client na ho to `"wrong client"` lautao, aur us token ko na use karo na rakho.
3. Service `401` de to ye token phenk do, phir se sign in karo (rule 2 yahan bhi lagta hai), aur ek baar aur poocho. Phir `401` aaye to wo token bhi phenk do aur `401` lautao.
4. Jawab `200` ho par uska `client` hamara na ho, to token phenk do aur `"wrong client"` lautao. Dobara mat poocho.
5. Koi aur status: wahi lautao. Token rehta hai.

**`leave(client)`**: client firm chhod raha hai. Is client ke saare tokens bhool jao, aur sirf isi ke.
