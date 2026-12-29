Ek hotel group apne front desk ke liye chat helper lagwa raha hai. Model khud hotel ke system mein nahi dekh sakta. Wo sirf likhta hai ki use kaunsa tool chahiye: "room 204 ke liye `room_status` call karo". Tumhara code tool chalata hai aur jawab wapas bhejta hai.

**`answer_calls(tools, calls)` likho.** Har call ke liye ek dict return karo, calls ke kram mein: `{"id": the call's id, "result": what the tool gave}`.

- `tools` dicts ki list hai, jinme `"name"` aur `"run"` hain. `run` ek function hai jo ek dict leta hai, yaani arguments. Pehle group ke common tools aate hain, phir hotel ke apne. Agar koi naam do baar aaye, to **baad wala** maana jaata hai: hotel common tool ko badal sakta hai.
- `calls` dicts ki list hai, jinme `"id"`, `"tool"` aur aksar `"args"` hota hai. Agar `"args"` nahi hai ya `None` hai, to tool ko koi argument nahi chahiye: use khaali dict do.
- `None`, `0` aur khaali list bhi jawab hain. Unhe jaisa hai waisa hi wapas bhejo.

Jo bhi tool call hota hai, wo list mein hai. Function ke aas paas ka program hotel ke data se tools banata hai aur tumhare jawab print karta hai.
