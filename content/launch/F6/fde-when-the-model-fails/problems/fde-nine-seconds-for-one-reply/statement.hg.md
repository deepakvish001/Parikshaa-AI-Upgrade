Steps ki chain ko ek deadline ke andar chalao: har step ko sirf utna time do jitna diya ja sakta hai.

Airline ki bag chat ki ek reply ke liye kai steps chahiye. Unke timeouts judte jaate hain, aur passengers chat band kar dete hain. Airline ka vaada hai: **9 second** mein reply.

**`run_chain(app, steps, deadline)` likho.** Saare times milliseconds mein hain.

- `app.now()`: "send" dabane se ab tak ka time; shuru mein ye 0 se zyada ho sakta hai.
- `app.run(name, ms)`: ek step ko zyada se zyada `ms` milliseconds chalata hai. Step theek se khatam ho to `True` deta hai, fail ho ya roka jaaye to `False`.

`steps` dicts ki list hai, chalne ke kram mein. Har ek mein naam hai aur:

- `"limit"`: is step ko kabhi bhi zyada se zyada itna mil sakta hai;
- `"least"`: isse kam mein ise shuru karne ka koi fayda nahi;
- `"must"`: `True` agar is step ke bina reply ban hi nahi sakti.

Har step ke liye baari baari:

1. `deadline` tak bacha hua time lo aur baad ke har `must` step ka `least` **bacha kar rakho**. Baaki is step ko milta hai, par uske `limit` se zyada kabhi nahi.
2. Ye uske `least` se kam ho to use shuru mat karo. Optional step chhod diya jaata hai. `must` step ho to **`"late"` return karo**.
3. Warna use theek utne hi time ke saath chalao. `must` step `False` de to **`"failed"` return karo**. Optional step de to aage badho.

Aakhri step ke baad **`"done"` return karo**.
