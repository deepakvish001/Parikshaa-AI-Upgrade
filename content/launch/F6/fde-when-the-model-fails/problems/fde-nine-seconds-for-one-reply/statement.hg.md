Bag chat ki ek reply ke liye steps ki poori chain chalti hai: bag dhoondho, rules dekho, model se likhvao, text ko vinamra banao. Har step ka apna timeout hai aur har ek use maanta hai. Phir bhi passengers 20 second rukte hain aur chat band kar dete hain, kyunki timeouts judte jaate hain. Airline ek hi vaada chahti hai: **passenger ke "send" dabane se 9 second**.

**`run_chain(app, steps, deadline)` likho.** Saare times milliseconds mein hain.

- `app.now()` button dabane se ab tak ka time hai. Jab tum shuru karte ho tab ye 0 se zyada ho sakta hai: message queue mein ruka tha.
- `app.run(name, ms)` ek step ko zyada se zyada `ms` milliseconds chalata hai. Step theek se khatam ho to `True` deta hai, aur fail ho ya `ms` ke baad roka jaaye to `False`.

`steps` dicts ki list hai, jis kram mein wo chalte hain:

- `"limit"`: is step ko kabhi bhi zyada se zyada itna mil sakta hai;
- `"least"`: isse kam mein ise shuru karne ka koi fayda nahi;
- `"must"`: `True` agar is step ke bina reply ban hi nahi sakti.

Har step ke liye baari baari nikalo ki use kitna de sakte ho. `deadline` tak bacha hua time lo, aur baad mein aane wale har `must` step ka `least` **bacha kar rakho**. Baaki step ko milta hai, par uske `limit` se zyada kabhi nahi.

- Agar ye uske `least` se kam hai, to use shuru mat karo. Optional step bas chhod diya jaata hai. `must` step ho to chain khatam: `"late"` return karo.
- Warna use theek utne hi milliseconds ke saath chalao. `must` step `False` de to `"failed"` return karo. Optional step de to aage badho.

Aakhri step ke baad `"done"` return karo.
