| Kahani me clue | Auzaar |
|---|---|
| "n baar", "1 se n tak" | `for` |
| "jab tak", "jab tak ki", ginti pata nahi | `while` |
| "kam se kam ek baar", baar-baar aane wala menu | `do-while` |
| "n ke digits", "ulta karo", "kitne digits" | `% 10` aur `/ 10` ke saath `while (n > 0)` |
| "pehla jo", "jab ... to ruko" | `break`, aksar flag ke saath |
| "jo ... unhe chhodo", "nazarandaaz karo" | `continue` |
| rows aur columns, grid, saari jodiyan | nested loops |
| "T test cases aate hain" | ek outer loop, andar reset |

**Trace table.** Submit se pehle, ya jab jawab galat ho, ek chhota input lo aur table bharo: har variable ka ek column, har pass ki ek row. Neeche Udaharan 3 me ek slider ki tarah hai. Phir teen sawaal poochho:

1. **Pehla pass:** kya shuru ki values sahi hain?
2. **Aakhri pass:** kya loop sahi pal par rukta hai, ek pass pehle ya baad nahi?
3. **Ginti:** aapne kitni rows likhi? Kya utne hi pass chahiye the?

**Ek hal kiya pattern: nested loops + condition.** n by n square chhapo: border par `#`, andar `.`. Rows bahar, columns andar. Koi cell border par hai jab `i == 1 || i == n || j == 1 || j == n`. 4 ke liye beech ki rows `#..#` hain. Sire: n = 1 ek `#` chhaapta hai, aur n = 2 me andar kuch hai hi nahi.
