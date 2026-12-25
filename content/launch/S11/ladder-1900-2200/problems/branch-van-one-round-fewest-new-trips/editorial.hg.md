## Samasya

**Kam se kam one-way trips jodo ki ek band chakkar har trip ek baar chale.**

```text
Input   Output
8 5     4
1 2     1 3
2 1     4 5
3 4     7 1
5 6     6 5
5 7
```

Transfers ke teen groups hain: branches 1 aur 2, branches 3 aur 4, aur branches 5, 6 aur 7. Pehla group balanced hai phir bhi use ek extra trip chahiye. Doosre ko ek aur teesre ko do, to jawab 4 hai.

## Samasya samjho

- Band chakkar har branch se utni baar nikalta hai jitni baar aata hai.
- Jin branches me seedha ya doosron ke through koi transfer common nahi, wo alag groups hain.
- Bina transfer wali branches nahi ginti.

> **Note:** Balanced group ko bhi ek trip bahar aur ek andar chahiye, warna van use kabhi chhod nahi sakti.

## Hal tak pahuncho

### Example 1: do khuli chains

Transfers 1→2, 2→3 aur 4→5 lo. Branch 3 par aane zyada hain aur branch 1 se jaane zyada. Doosre group me branch 5 ko bhejna hai aur branch 4 ko lena hai. 3 → 4 aur 5 → 1 jodo. Dono groups jud gaye aur har branch balanced hai, 2 trips me.

**Kyun ye example?** Har chain ko alag balance karna 2 trips leta aur do chakkar chhodta; ring 2 trips me ek chakkar deti hai.

### Brute force

0, phir 1, phir 2 extra trips ka har set try karo. Sets ki ginti phat jati hai.

### Optimal

Band chakkar tab hota hai jab har branch par aane aur jaane barabar hon aur saari trips judi hon. Jahan aane zyada hain wahan extra jaane chahiye, aur jahan jaane zyada hain wahan extra aane. Kai groups hon to har ek ko kam se kam ek extra departure chahiye, to jawab kam se kam har group ke max(1, uske missing departures) ka jod hai. Ise paane ke liye har group se agle group ko ring me ek trip bhejo, aisi branch se jise departure chahiye (balanced group me koi bhi) aur aisi par jise arrival chahiye. Phir bache hue pair karo. Ek hi group ho to sirf pair karo.

## Code likho

Input padho, `addTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:branch-van-one-round-fewest-ne-run]]

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: branches balance karna aur bhool jaana ki transfers alag groups me ho sakte hain.

**Band chakkar ko balance aur connection dono chahiye; dono ek hi nayi trips se theek karo.**
