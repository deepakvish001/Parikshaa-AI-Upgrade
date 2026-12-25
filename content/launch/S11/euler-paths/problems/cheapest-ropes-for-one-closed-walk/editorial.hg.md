## Samasya

**Sabse sasti nayi rassiyan jodo taaki ek band chakkar har rassi theek ek baar use kare.**

```text
Input         Output
5 2           18
1 3 4 10 12
1 2
4 5
```

Posts 1, 2, 4 aur 5 odd hain. Post 1 aur 4 ke baad wale gaps ko ek ek rassi milti hai. Phir dono groups post 2 se 4 jaakar aur wapas aakar judte hain.

## Samasya samjho

- Band chakkar ke liye har post even aur saari rassiyan ek connected group me honi chahiye.
- Lambi rassi ki laagat neeche ke gaps wali chhoti rassiyon ke barabar hai.
- Bina rassi wali posts ko chhodna ya unse guzarna dono free hai.

> **Note:** Isliye itna tay karna kaafi hai ki har gap ke upar kitni nayi rassiyan hon.

## Hal tak pahuncho

### Example 1: do groups jo aapas me ghuse hain

Positions 1, 2, 3, 4, ek dohri rassi 1 se 3 aur ek 2 se 4. Sab posts even hain, to koi gap forced nahi. Padosi used posts 1 aur 2 alag groups me hain: lambai 1 ki dohri rassi unhe jodti hai, laagat 2.

**Kyun ye example?** Isse dikhta hai ki groups ka aas paas line me alag alag hona zaroori nahi, aur sabse achha link kahin bhi ho sakta hai jahan wo padosi hon.

### Brute force

Nayi rassiyon ke saare sets try karo, ya parity aur groups par search karo; dono posts ke saath exponential badhte hain.

### Optimal

Har nayi rassi ko ek ek gap wali rassiyon me todo: laagat aur parity wahi. Gap kaatne par use paar karne wali rassiyon ki parity baayein odd posts ki ginti jaisi hoti hai, to odd gap ko ek rassi chahiye, aur parity ke liye ek kaafi hai. Extra rassiyan jode me hi aayengi. Wo sirf groups jodne ke kaam ki hain, to spanning tree banao: candidate links padosi used posts hain, har ek ki laagat doori ka do guna, sabse chhota pehle.

## Code likho

Input padho, `cheapestRopes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-ropes-for-one-closed-run]]

Time complexity O((n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: bina rassi wali posts ko jodna, ya sirf lagataar number wali posts ko link karna.

**Parity single rassiyan tay karti hai; spanning tree dohri.**
