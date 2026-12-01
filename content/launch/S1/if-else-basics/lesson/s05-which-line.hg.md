Faislon ke saath dry run me ek aur column hota hai: **kaunsa raasta liya gaya**. Teen inputs ke saath Udaharan 3 lo:

| Input marks | `marks >= 33` | Kaunsa block chala | Output |
|---|---|---|---|
| 72 | true | if | `Pass` |
| 33 | true | if | `Pass` |
| 32 | false | else | `Fail` |

Hamesha **teen** inputs test karo: har taraf ek saaf wala aur **ek bilkul seema par**. Seema hi wo jagah hai jahan `>` banaam `>=` jawab badalta hai.

**Shabd milaana.** Udaharan 4 jaanchta hai ki shabd `chai` hai ya nahi. C++ me `string` values `==` se milti hain. Java me `String` values ko `word.equals("chai")` se milao. Strings par Java ka `==` alag sawaal poochhta hai (kya dono memory me bilkul ek hi object hain), jo S2 me milega; abhi ke liye **Java strings ke liye hamesha `equals` use karo**.
