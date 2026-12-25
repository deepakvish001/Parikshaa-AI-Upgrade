Ek house ke students ki line mein ek message neeche jaata hai aur jawab upar lautta hai. Line ka student `i` `line[i]` hai, ek object `{ name, wait }`. Kai houses **ek saath** chalte hain.

**Async function `relay(line, i, log)` likho.** Student `i` ke liye:

1. Turant `log(name + " out")` likhta hai.
2. `wait` baar rukta hai, har baar `await null` se.
3. Agar student line ka aakhri hai, to `1` return karta hai.
4. Warna student `i + 1` ke liye `relay` call karta hai, us call ko ek baar await karta hai, `log(name + " back " + c)` likhta hai, jahan `c` lauta hua number hai, aur `c + 1` return karta hai.

Aur koi `await` mat jodo. Iske aas paas ka program likha hua hai. Wo ek bell chalu karta hai jo `ring 1` se `ring r` tak likhti hai, har ek se pehle ek `await null`. Phir wo har house ke liye `relay(line, 0, log)` call karta hai bina ruke, `all sent` likhta hai, aur har house ka number `c` aane par `house done c` likhta hai, jahan `house` us house ka naam hai.
