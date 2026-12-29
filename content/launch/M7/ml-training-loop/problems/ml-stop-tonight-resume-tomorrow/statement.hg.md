Training run ko aise save karo ki dobara chalane par **har step ke baad wahi weights milein, aakhri decimal tak**, jaise kabhi ruka hi nahi.

Starter mein class `Run` hai. Ye $\hat{y} = X w$ fit karta hai chhote batches, momentum, warm hone wale rate aur har epoch mein naye shuffle ke saath, aur apne best epoch ke weights yaad rakhta hai. `run.step()` ek batch karta hai. Class dhyan se padho: ek step kaunse fields badalta hai?

**Do functions likho.**

1. `pack(run)` ek dictionary return karta hai jisme aage chalne ke liye sab kuch ho. Wo `json.dumps` se text file mein likhi jayegi, to usme sirf plain Python numbers, strings, booleans, lists aur dictionaries hon, arrays nahi. Ye snapshot hai: run iske baad chalta rehta hai, aur snapshot uske saath nahi badalna chahiye.
2. `unpack(state, X, y, settings)` ko file se wahi dictionary, wahi data aur settings milte hain, aur wo `Run` return karta hai jo snapshot se aage chale. `Run(X, y, **settings)` bilkul shuru wala run banata hai.

`X`, `y` aur `settings` kahin aur safe hain; unhe pack mat karo. Python ka `json` har float exact rakhta hai, `inf` bhi.

Program `k` power cuts chalata hai. Har ek mein wo step `save` tak jaata hai, `pack` call karta hai, step `crash` tak chalta hai aur run phenk deta hai. Phir `unpack` call karke step `save` se aage chalta hai. End mein step `total` tak chalata hai.
