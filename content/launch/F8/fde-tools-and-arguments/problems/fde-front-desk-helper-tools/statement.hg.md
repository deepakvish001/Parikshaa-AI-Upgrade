**`answer_calls(tools, calls)` likho: model jo tool maange use chalao aur uska jawab wapas bhejo.**

Hotel ka chat helper khud hotel ke system mein nahi dekh sakta. Model sirf likhta hai ki use kaunsa tool chahiye, jaise ek room ke liye `room_status`, aur tumhara code use chalata hai.

- `tools` dicts ki list hai, jinme `"name"` aur `"run"` hain. `run` ek function hai jo ek dict leta hai, yaani arguments. Koi naam do baar aaye to **baad wala** maana jaata hai: hotel common tool ko badal sakta hai.
- `calls` dicts ki list hai, jinme `"id"`, `"tool"` aur aksar `"args"` hota hai. `"args"` na ho ya `None` ho, to tool ko khaali dict do.

Jo bhi tool call hota hai, wo list mein hai. `None`, `0` aur khaali list bhi jawab hain: unhe jaisa hai waisa hi wapas bhejo.

**Har call ke liye ek dict return karo, calls ke kram mein: `{"id": the call's id, "result": what the tool gave}`.**

Function ke aas paas ka program tools banata hai aur tumhare jawab print karta hai.
