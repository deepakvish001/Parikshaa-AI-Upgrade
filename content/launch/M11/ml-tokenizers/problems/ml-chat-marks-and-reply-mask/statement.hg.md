Kai turns wali chat ko chat template se **ids** ki ek patti me badlo, limit me fit karne ke liye purane turns kaato, aur batao ki model ko kaunse ids likhna sikhana hai.

**Mark** wo id hai jo koi type kiya text nahi bana sakta:

- `<|start|>` = 256
- `<|end|>` = 257
- `<|system|>` = 258
- `<|user|>` = 259
- `<|assistant|>` = 260

Text apne UTF-8 bytes banta hai, ids 0 se 255. Ek turn: start mark, role mark, text ke bytes, end mark. $b$ bytes text ho to uski length

$$\text{size} = b + 3$$

Koi message me `<|end|>` letters type kar sakta hai. Wo **plain text** hai: 7 aam bytes, id 257 kabhi nahi.

**`chat_ids(turns, limit)` likho.** `turns` strings ke pairs `(role, text)` ki list hai, sabse purana pehle; `role` `"system"`, `"user"` ya `"assistant"` hai. System turn sirf pehla turn ho sakta hai.

- Aakhri turn assistant ka na ho to patti ek **open reply** par khatam hoti hai: do ids 256 aur 260, jahan se model aage likhe.
- Patti me zyada se zyada `limit` ids ho sakte hain, open reply samet. Lambi ho to poore turns **sabse purane pehle** hatao. System turn ho to hamesha rehta hai.
- System turn ke baad rakha pehla turn user ka hona chahiye, taaki koi jawab bina sawaal ke na rahe. In rules me jitne turns reh sakein utne rakho.
- Ek bhi user turn na bach sake to patti khaali hai.

**`ids` aur `mask` return karo**, same shape `(k,)` ke do 1-D `int64` arrays. **Loss mask** har assistant turn ke text bytes aur us turn ke end mark ke liye `1` hai, baaki sab ke liye `0` (uske start aur role marks aur open reply ke liye bhi).
