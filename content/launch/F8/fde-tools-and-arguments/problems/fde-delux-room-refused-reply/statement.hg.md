**`run_for_model(tool, args, log)` likho: `tool(args)` ek baar call karo aur aisa dict return karo jo model ko bataye ki aage kya karna hai.**

Hotel ke helper ne "delux" room par model ko sirf ek error number bataya, to model ne wahi call gyarah baar bheji. Ek aur baar guest ko program ke error ka poora text padhkar suna diya gaya.

`BadInput` aur `Busy` program mein diye hue hain.

- **Tool chal jaata hai.** `{"ok": True, "result": what it gave}` return karo.
- **`BadInput` raise hota hai.** Error `e` mein `e.field` aur `e.allowed` hain, jo kam se kam ek text ki list hai. `{"ok": False, "next": "fix", "message": ...}` return karo. Message mein do sentences hain, beech mein ek space:
  - `room_type was "delux".` jisme value `args` se JSON ke roop mein aati hai (`json.dumps(value, ensure_ascii=False)`), ya `room_type is missing.` agar `args` mein ye field nahi hai;
  - `Use one of: single, twin.` jisme allowed texts diye gaye kram mein hain. 5 se zyada hon to pehle 5 ke naam do aur batao kitne bache: `Use one of: a, b, c, d, e and 3 more.`
- **`Busy` raise hota hai.** `{"ok": False, "next": "repeat", "message": "The hotel system is busy. Make the same call once more."}` return karo.
- **Koi aur exception raise hota hai.** `str(error)` ko list `log` mein jodo; model ko wo dikhna nahi chahiye. `{"ok": False, "next": "stop", "message": "This tool does not work now. Offer the guest the front desk."}` return karo.

Sirf ye aakhri case `log` mein likhta hai.
