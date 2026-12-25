## Samasya

**Lagaataar dinon ka sabse lamba daur batao jisme har din kam se kam k basket hon.**

```text
Input           Output
7 5             3
6 8 2 5 9 7 1
```

Target 5 ke saath din 1 aur 2 good hain, din 3 nahi, din 4, 5 aur 6 good hain aur din 7 nahi. Sabse lamba daur 3 ka hai.

## Samasya samjho

- `k` ek din ka target hai.
- Sirf saath-saath wale din ek run me aa sakte hain.
- Koi din target tak na pahunche to jawab 0 hai.

> **Note:** Ek hi kharab din run tod deta hai.

## Hal tak pahuncho

### Example 1: do run wala hafta

`k = 4` aur din 4, 5, 6, 1, 7, 8 lo. Run 1, 2, 3 jaata hai, to best 3. Din 4 par 1 basket hai, to run 0 ho jaata hai. Phir 1, 2 hota hai. Best 3 hi rehta hai.

**Kyun ye example?** Lamba run pehle aata hai, to sirf aakhri run print karne par 2 aata aur galat hota.

### Brute force

Har din se ek ginti shuru karo aur din good rahne tak aage badho. Sahi hai, par wahi din baar-baar ginta hai.

### Optimal

Din ek-ek karke padho aur do numbers rakho. `run` un good dinon ki ginti hai jo aaj par khatam hote hain. `best` ab tak ka sabse bada `run` hai. Good din par `run` ek badhta hai. Kharab din par 0 ho jaata hai. Har din ke baad `run` bada ho to `best` update karo.

## Code likho

Input padho, `longestRun` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:basketball-longest-good-practi-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: kharab din par run ko reset karna bhool jaana, jisse saare good din ek saath gin liye jaate hain. Doosri galti aakhir me `best` ki jagah `run` print karna hai.

**Chalu streak aur best streak ko alag rakho.**
