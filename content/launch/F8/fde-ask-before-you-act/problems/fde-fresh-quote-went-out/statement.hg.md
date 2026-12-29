Nandan Wholesale 300 chhoti dukaanon ko chawal, cheeni aur tel bechta hai. Uske naye purchase agent ko "sirf dekhna" tha. Pehli subah usne `get_fresh_quote` call kiya, aur nau mills ko rate poochhne wali mail chali gayi. Naam `get` se shuru hota tha, isliye kisi ne use write samjha hi nahi.

Ab har tool ek table `kinds` mein hai, jisme `"read"` ya `"write"` likha hai. Padhna free hai. **Write ke liye owner ka yes chahiye.**

**`run_turn(calls, kinds, desk)` likho.** `calls` wo calls hain jo model ek turn mein karna chahta hai, kram se. Har call ek dict hai jisme `id`, `tool` aur `args` hain. Tumhare paas hai:

- `desk.run(call)` call karta hai aur uska result, ek text, lautata hai.
- `desk.ask(call)` call owner ko dikhata hai. Ye `"yes"`, `"no"`, ya `None` lautata hai jab usne abhi jawab nahi diya.

Calls ko kram se lo:

1. Jis tool ka kind `"read"` hai wo turant chalta hai. Owner se poochha nahi jaata.
2. Baaki sab write hai, **wo tool bhi jo table mein nahi hai**. Poochho, aur sirf `"yes"` ke baad chalao.
3. Jab owner ne kisi write ka jawab nahi diya, to wo write ruki rehti hai, aur **is turn ki har baad wali write bhi bina poochhe ruki rehti hai**: ho sakta hai wo pehli par tiki ho. Baad ke reads phir bhi chalte hain.

Ek list return karo jisme har call ke liye ek dict ho, usi kram mein: `{"status": "done", "result": ...}`, no ke baad `{"status": "refused"}`, ya `{"status": "waiting"}`.
