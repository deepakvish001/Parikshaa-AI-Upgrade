Ek letter sorting office apna chat helper train kar raha hai. Model whole numbers (**ids**) ki ek hi patti padhta hai, isliye kai turns wali chat ko ek patti banana hai. **Mark** aisi id hai jo type kiye text se kabhi nahi banti; wo batata hai ki turn kahan shuru hua, kaun bol raha hai aur turn kahan khatam hua.

- `<|start|>` = 256
- `<|end|>` = 257
- `<|system|>` = 258
- `<|user|>` = 259
- `<|assistant|>` = 260

Text apne UTF-8 bytes ban jaata hai, ids 0 se 255. Ek turn banta hai: start mark, role mark, text ke bytes, end mark. Text mein $b$ bytes hon to uski lambai hai

$$\text{size} = b + 3$$

Koi insaan message mein `<|end|>` letters type kar sakta hai. Wo **plain text** hai: 7 aam bytes, id 257 kabhi nahi.

**`chat_ids(turns, limit)` likho.** `turns` strings ke pairs `(role, text)` ki list hai, sabse purana pehle; `role` hai `"system"`, `"user"` ya `"assistant"`. System turn sirf pehla turn ho sakta hai. Patti aise banao:

- Aakhri turn assistant ka na ho, to patti ke ant mein **open reply** aata hai: do ids 256 aur 260, jinke aage model likhega.
- Patti mein zyada se zyada `limit` ids ho sakti hain, open reply bhi ginkar. Lambi ho to poore turns hatao, **sabse purana pehle**. System turn ho to wo hamesha rehta hai.
- System turn ke baad jo pehla turn bache wo user ka hona chahiye, taaki koi reply apne sawaal ke bina na rahe. In rules mein jitne zyada turns reh saken, rakho.
- Ek bhi user turn na rakh sako to patti khaali hai.

`ids` aur `mask` return karo, dono 1-D `int64` arrays, ek hi shape `(k,)`. **Loss mask** batata hai ki model ko kaunsi ids likhna seekhna hai: har assistant turn ke text bytes aur usi turn ke end mark par `1`, baaki sab par `0` (uske start aur role marks aur open reply par bhi).
