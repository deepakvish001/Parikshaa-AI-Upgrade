## Samasya

**Aise pedon ka sabse bada total batao jinme se koi do saath-saath na hon.**

```text
Input       Output
5           17
8 3 2 9 4
```

Har ped ke baad best totals 8, 8, 10, 17 aur 17 hain, to Harpal 17 amrood leta hai.

## Samasya samjho

- `ripe[i]` ek ped ki ginti hai.
- Chune hue do pedon ke beech kam se kam ek ped hona chahiye.
- Unke beech do ya zyada ped bhi ho sakte hain.

> **Note:** Jawab lagbhag 5 · 10^13 tak ja sakta hai, isliye 32-bit integers kaafi nahi.

## Hal tak pahuncho

### Example 1: chaar ped

7, 2, 1, 8 lo. Ped 1 ke baad best 7 hai. Ped 2 par 7 hi rehta hai. Ped 3 par max(7, 7 + 1) = 8. Ped 4 par max(8, 7 + 8) = 15.

**Kyun ye example?** Best set lagaataar do ped chhodta hai, jo har-doosra-ped wala seedha rule nahi pakadta.

### Brute force

Har ped ko chunkar aur chhodkar dekho. Ye lagbhag 2 ki power n choices hain, jo 100000 pedon ke liye namumkin hai.

### Optimal

Aakhri ped dekho. Use chhoda to jawab usse pehle wale pedon ka best hai. Use chuna to padosi bahar hai, to use pehle i - 2 pedon ke best me jodo. Dono me bada lo. Sirf pichhle do jawab chahiye, to do variables kaafi hain.

## Code likho

Input padho, `bestPick` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:orchard-no-neighbour-trees-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: sirf odd jagahon ke jod ko even jagahon ke jod se milana.

**Lo ya chhodo, phir dono me se behtar rakho.**
