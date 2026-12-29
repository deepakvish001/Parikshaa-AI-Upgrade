**Method `static int[] totals(ExecutorService pool, Sheet sheet, int t)` likho** jo `t` innings ko teen threads ke pool par jode.

- Har innings `i` (`0` se) ke liye `pool` mein ek `Callable<Integer>` submit karo. Wo `sheet.ball(i, j)` se balls `0` se `sheet.size(i) - 1` tak order mein padh kar sum return karta hai.
- Length `t` ka array return karo, totals **innings ke order mein**.
- Sheet phati ho sakti hai: tab `sheet.ball` `IllegalStateException` throw karta hai. Us innings ka total `-1`; baaki hamesha ki tarah.

Diya hua program pool banata aur band karta hai. Wo tumhare totals, phir pool ke bahar padhi gayi balls ki ginti (`0` honi chahiye) print karta hai.
