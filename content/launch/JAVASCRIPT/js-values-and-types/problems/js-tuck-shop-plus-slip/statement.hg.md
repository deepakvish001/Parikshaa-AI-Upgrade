School ke tuck shop par billing machine parchi ki entries ko left se right `+` se jodti hai: wo pehli entry se shuru karke `total = total + next` karti hai. Kuch entries number hain aur kuch digits wali strings, isliye print hua total ajeeb ho sakta hai.

**Function `audit(parts)` likho** jo teen cheezon ka array return kare:
1. machine ka result, bilkul waisa jaisa JavaScript ka `+` banata hai;
2. asli total: saari entries ko number maan kar unka sum;
3. us entry ki position (`1` se ginti) jis par machine ka running result **pehli baar string bana**, ya `0` agar kabhi nahi bana.

String entry mein sirf digits hote hain, jaise `"20"` ya `"007"`. Number entry poora number hai aur negative bhi ho sakta hai. Function ke aas paas ka program likha hua hai.
