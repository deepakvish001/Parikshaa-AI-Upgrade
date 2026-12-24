## Samasya

**Sabse chhote trip ki seema aur har trip ke baad zaroori aaram ke saath sabse badi kamai nikalo.**

```text
Input        Output
5 2 1        18
3 4 -1 5 6
```

Din 1-2 aur din 4-5 do 2 din wale trip hain, beech me 1 din aaram. Kamai 7 + 11 = 18.

## Samasya samjho

- `m` ek trip ke kam se kam din hain.
- `r` do trips ke beech harbour ke kam se kam din hain.
- Jawab kam se kam 0 hai.

> **Note:** Trip jab tak lamba na ho, din dar din usse nahi parakh sakte. Uska pehla aur aakhri din saath chunna aasaan hai.

## Hal tak pahuncho

### Example 1: ek lamba trip banaam do chhote

m 2, r 0 aur catch 4, 4, -10, 4, 4 me do trip 16 dete hain. r 2 ho to in jodon me se ek hi banta hai, to best 8.

**Kyun ye example?** Isse dikhta hai ki sirf kharab din nahi, aaram ka niyam bhi plan tay karta hai.

### Brute force

Sea days ka har set aazmao aur har trip aur gap jaancho. 2 ki power n sets hain.

### Optimal

Maan lo `best[i]` pehle `i` dinon ka jawab hai. Din `i` harbour me hai to `best[i-1]`, ya din `j+1` se `i` tak ka trip wahan khatam hota hai to `best[j-r] + pre[i] - pre[j]`, jahan `j` zyada se zyada `i-m` hai. `j-r` negative ho to pehle kuch nahi tha, 0 lo. `j` par tika hissa `best[j-r] - pre[j]` hai, isliye ek running maximum kaafi hai.

## Code likho

Input padho, `bestHaul` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:long-trips-and-harbour-rest-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: trip se pehle ke paise ke liye `best[j]` lena. Isse aaram ke din chhoot jaate hain.

**Formula ko ant wale aur shuru wale hisse me todo, phir best shuruaat rakho.**
