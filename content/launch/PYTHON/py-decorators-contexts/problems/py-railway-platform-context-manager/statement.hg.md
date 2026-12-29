Aisa context manager likho jo kaam chalne tak station platform roke aur use free kare **chahe kaam fail ho jaaye**. Platforms `1` se `n` tak numbered hain.

**`@contextmanager` wale generator ki tarah `occupy(board, p, train, log)` likho.** `board[p]` platform `p` par khadi train ka naam hai, ya khaali ho to `None`.

- Platform `p` khaali na ho to `RuntimeError` raise karo. Kuch mat badlo aur kuch log mat karo.
- Warna `train` wahan rakho, `log` me `in p train` append karo, aur block ko ab bhare platforms ki ginti do (`as` ke baad wali value).
- Block khatam ho, normal tareeke se **ya exception se**, to platform khaali karo aur `out p train` append karo. Exception aage jaani chahiye.

Program ki har request blocks ki chain hai, ek ke andar ek. Block me ghus kar wo `busy` aur tumhari value log karta hai. Sabse andar wale block ka kaam fail ho sakta hai. Request ke log ke ant me program `done`, `failed` ya `refused` likhta hai.
