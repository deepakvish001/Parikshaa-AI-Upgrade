**Function `audit(parts)` likho** jo teen cheezon ka array return kare:
1. entries ko left se right bilkul JavaScript ke `+` jaisa jodne ka result: pehli entry se shuru, phir `total = total + next`;
2. asli total: saari entries ko number maan kar unka sum;
3. us entry ki position (`1` se ginti) jis par running result **pehli baar string bana**, ya `0` agar kabhi nahi bana.

String entry mein sirf digits hote hain, jaise `"20"` ya `"007"`. Number entry poora number hai aur negative bhi ho sakta hai. Function ke aas paas ka program likha hua hai.
