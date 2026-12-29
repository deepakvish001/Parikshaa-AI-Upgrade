Teen systems ke logs ko milakar time ke kram mein ek list banao.

Nau baje ke thodi der baad ek stock broker ke yahan kuch bigda. Teen teams ek-ek log bhejti hain aur kehti hain: "Hum nahi the." Har system time apne dhang se likhta hai:

- **gateway**: har line ek JSON object, `{"ts": 1791603901250, "msg": "order 8841 accepted"}`. `ts` 1970-01-01 00:00:00 UTC se ab tak ke **milliseconds** hain. Text `msg` hai.
- **risk**: `10-10-2026 09:15:01,300 WARN margin low for 8841`. Ye din-mahina-saal hai, **Indian time** mein (UTC + 5 ghante 30 minute), milliseconds se pehle comma. Jo lines aise time se shuru **nahi** hotin wo stack trace hain, aur apne upar wali entry ki hain.
- **link**: `2026-10-10T03:45:02Z sent 8841`. Ye UTC hai, poore seconds mein; milliseconds `000` hain.

risk aur link mein text wo sab hai jo time (`Z` samet) aur ek space ke baad aata hai.

**`one_timeline(logs, start, end)` likho.** `logs` ek dict hai jismein lines ki lists `gateway`, `risk` aur `link` hain. `start` aur `end` Indian time hain, jaise `"2026-10-10 09:15:00"`.

**Dicts ki list return karo**, `start` (shaamil) se `end` (shaamil **nahi**) tak ki entries:

`{"at": "2026-10-10 09:15:01.300", "from": "risk", "text": "WARN margin low for 8841", "more": 2}`

1. `at` Indian time hai, milliseconds ke teen digits ke saath.
2. `more` entry ki extra lines ki ginti hai; gateway aur link ke liye `0`.
3. Time se sort karo. Ek hi millisecond par gateway, risk, link; ek log ke andar uski file ka kram. File mein ek-do lines aage-peeche ho sakti hain.
4. Risk file ke bilkul shuru ki stack trace lines chhod do: unki entry pata nahi.
