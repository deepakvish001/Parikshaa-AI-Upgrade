Kavita ne accounting firm ke page par apni stationery ki dukaan ki cash book kholi aur use ek cement dealer ki bikri dikhi. Firm ke 300 clients hain, har client apni permission khud deta hai, aur unmein se do ka naam ek hi hai. Tokens rakhne wala hissa naye sire se likhna hai.

**`LedgerDesk` class likho.** Ye ek baar banti hai, `LedgerDesk(signin, api, clock)`, aur saare clients ke kaam aati hai.

- `signin.new_token(client_id, scope)` `None` lautata hai jab ye client hume permission nahi deta; warna `{"token": …, "expires_in": …, "client": …}`. `client` us client ki ID hai jisne asal mein permission di. Wo koi aur ho sakta hai: do dukaan wala ek maalik "Allow" dabate waqt doosri dukaan ke naam se signed in tha.
- `api.get(path, token)` `{"status": …}` lautata hai, aur status `200` ke saath `"client"` bhi, yaani data kiska hai, aur `"rows"`.
- `clock.now()` seconds mein time deta hai.

**`fetch(client, scope, path)`**: `client` `{"id": "C104", "name": "Sharma Traders"}` hai; sirf ID sabki alag hoti hai. Rows lautao, ya neeche likha word ya number.

1. Tokens rakho aur phir se use karo, par sirf usi client **aur** usi scope ke liye, aur tabhi tak jab `60` second se zyada zindagi bachi ho. Warna sign in karo. Jo token abhi aaya hai use karo, chahe uski zindagi kitni bhi chhoti ho.
2. Sign in `None` de to `"no permission"` lautao. Uska `client` hamara client na ho to `"wrong client"` lautao, aur us token ko na use karo na rakho.
3. Service `401` de to ye token phenk do, phir se sign in karo (rule 2 yahan bhi lagta hai), aur ek baar aur poocho. Phir `401` aaye to wo token bhi phenk do aur `401` lautao.
4. Jawab `200` ho par uska `client` hamara na ho, to ye rows kisi ko mat dikhao: token phenk do aur `"wrong client"` lautao. Dobara mat poocho.
5. Koi aur status: wahi lautao. Token rehta hai.

**`leave(client)`**: client firm chhod raha hai. Is client ke saare tokens bhool jao, aur sirf isi ke.
