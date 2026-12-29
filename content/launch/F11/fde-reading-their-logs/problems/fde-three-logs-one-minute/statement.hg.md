Nau baje ke thodi der baad ek stock broker ke yahan kuch bigda. Teen teams tumhe teen logs bhejti hain, aur har ek kehti hai: "Hum nahi the." Pehla kaun tha, ye dekhne ke liye tumhe time ke kram mein **ek** list chahiye. Par har system time apne dhang se likhta hai:

- **gateway**: har line ek JSON object, `{"ts": 1791603901250, "msg": "order 8841 accepted"}`. `ts` 1970-01-01 00:00:00 UTC se ab tak ke **milliseconds** hain. Text `msg` hai.
- **risk**: `10-10-2026 09:15:01,300 WARN margin low for 8841`. Ye din-mahina-saal hai, **Indian time** mein (UTC + 5 ghante 30 minute), milliseconds se pehle comma. Text wo sab hai jo time aur ek space ke baad aata hai. Risk engine crash hone par stack trace likhta hai: aisi lines jo aise time se shuru **nahi** hotin. Wo apne upar wali entry ki hain.
- **link**: `2026-10-10T03:45:02Z sent 8841`. Ye UTC hai, poore seconds mein; milliseconds `000` maano. Text wo sab hai jo `Z` aur ek space ke baad aata hai.

**`one_timeline(logs, start, end)` likho.** `logs` ek dict hai jismein lines ki teen lists hain: `gateway`, `risk` aur `link`. `start` aur `end` Indian time hain, jaise `"2026-10-10 09:15:00"`.

`start` (shaamil) se `end` (shaamil **nahi**) tak ki entries dicts ki list mein return karo:

`{"at": "2026-10-10 09:15:01.300", "from": "risk", "text": "WARN margin low for 8841", "more": 2}`

- `at` Indian time hai, milliseconds ke teen digits ke saath.
- `more` entry ki extra lines ki ginti hai; gateway aur link ke liye `0`.
- List time se sort hai. Ek hi millisecond par pehle gateway, phir risk, phir link; ek hi log ki entries apni file wala kram rakhti hain. File mein ek-do lines aage-peeche ho sakti hain.
- Files badi files mein se kaati gayi hain. Agar risk file stack trace ki lines se shuru hoti hai, to unki entry koi nahi jaanta: un lines ko chhod do.
