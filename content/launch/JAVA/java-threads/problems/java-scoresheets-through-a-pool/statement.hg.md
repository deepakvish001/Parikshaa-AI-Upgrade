Ek cricket league mein `t` haath se likhi scoresheets hain, har innings ki ek. Teen helper threads ke pool ko unhe jodna hai.

**Method `static int[] totals(ExecutorService pool, Sheet sheet, int t)` likho.** Har innings `i` (`0` se) ke liye `pool` mein ek `Callable<Integer>` submit karo. Wo `sheet.ball(i, j)` se balls `0` se `sheet.size(i) - 1` tak order mein padhta hai aur unka sum return karta hai. Length `t` ka array return karo jisme totals **innings ke order mein** hon.

Sheet phati ho sakti hai: tab `sheet.ball` kisi ball par `IllegalStateException` throw karta hai. Us innings ka total `-1` hai; baaki innings hamesha ki tarah gini jaati hain.

Tumhare method ke aas paas ka program pool banata aur band karta hai. Wo tumhare totals print karta hai, aur phir ye ki pool ke bahar ke thread ne kitni balls padhin (ye `0` hona chahiye).
