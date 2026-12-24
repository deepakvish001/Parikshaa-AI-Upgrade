## Samasya

**Har nayi sadak ke baad ab tak ki sadkon se saare gaon jodne ka sabse sasta kharcha batao.**

```text
Input   Output
3 5     -1
1 2 5   -1
1 2 3   7
2 3 4   4
1 3 1   3
2 3 2
```

Do reports ke baad gaon 3 ki koi sadak nahi. Teesri se 3 + 4 = 7. Kharche 1 wali sadak apne loop ki sabse mehngi sadak hata deti hai, aur 2 wali bhi, to 4 aur phir 3.

## Samasya samjho

- Reports sirf sadkein jodti hain, koi hatati nahi.
- `i`-vi output line reports 1 se `i` tak use karti hai.
- `-1` wali lines sirf pehle number se pehle aa sakti hain.

> **Note:** Saare gaon jud jaane ke baad bhi nayi sadak jawab ghata sakti hai.

## Hal tak pahuncho

### Example 1: sudharta hua triangle

Sadkein 1-2 kharcha 9 aur 2-3 kharcha 8 lo: plan 17 ka. Ab 1-3 kharcha 2 report hoti hai. Teeno ek loop banati hain, aur uski sabse mehngi sadak, 9, hat jaati hai. Plan 10 ka.

**Kyun ye example?** Ek sasti report purani sadak ko plan se nikaal deti hai.

### Brute force

Har report ke baad ab tak ki saari sadkon par greedy dobara: karib 18 million checks aur sorting, Python me bahut slow.

### Optimal

Jo sadak kisi loop me sabse mehngi ho, wo kabhi zaroori nahi. Aur sadkein aane se wo loop bana rehta hai, to reject hui sadak hamesha reject rehti hai. Isliye sirf maujooda forest mayne rakhta hai, zyada se zyada `n - 1` sadkein. Unhe kharche se sorted rakho, nayi daalo, aur is chhoti list par naye disjoint set ke saath greedy chalao. Har report par karib `n` steps.

## Code likho

Input padho, `afterReports` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cheapest-plan-after-every-surv-run]]

Time complexity O(q · n) hai aur extra space O(n) hai.

Aam galti: ek hi disjoint set me hamesha ke liye groups jodte rehna. Wo purani sadak ko sasti nayi se kabhi nahi badal sakta.

**Reject hui edge wapas nahi aati, isliye forest hi poori memory hai.**
