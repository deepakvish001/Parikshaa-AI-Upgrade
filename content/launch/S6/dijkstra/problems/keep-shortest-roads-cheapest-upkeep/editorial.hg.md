## Samasya

**Sabse kam total upkeep wali roads chuno jisse hub se har shortest distance wahi rahe.**

```text
Input     Output
4 6       8
1 2 2 5
1 3 4 1
1 4 9 1
2 3 2 7
3 4 1 3
2 4 3 2
```

Rakhi roads 1-2, 1-3 aur 2-4 hain, upkeep 5 + 1 + 2 = 8. Road 1-4 itni lambi hai ki kaam ki nahi.

## Samasya samjho

- Length distance tay karti hai aur upkeep daam.
- Rakhi roads se har distance bilkul wahi rehna chahiye, lagbhag nahi.
- Ek area ho to jawab 0 hai.

> **Note:** Lengths positive hain, to aakhri roads par peeche chalne se hamesha hub ke paas jaate hain aur loop nahi banta.

## Hal tak pahuncho

### Example 1: ek area tak do barabar raaste

Areas 1, 2, 3, 4 lo. Area 4 tak 2 se ya 3 se barabar length me pahunchte hain. 2 wali road 9 ki aur 3 wali 2 ki hai, to 3 wali rakho.

**Kyun ye example?** Search me pehli mili road sasti ho, ye zaroori nahi.

### Brute force

Saari roads se distances behtar karo jab tak kuch badle, phir har area ki sabse sasti aakhri road chuno. Lambi line me hazaaron rounds lagte hain.

### Optimal

u se v wali road ko tight kaho jab dist[u] + length, dist[v] ke barabar ho. Area ka distance tabhi bachta hai jab uske andar aati koi tight road rakhi ho. Har area ke liye ek tight road kaafi bhi hai, kyunki un par peeche chal kar sahi length se hub milta hai. Choices ek doosre par asar nahi karti, to har area ki sabse sasti lo.

## Code likho

Input padho, `cheapestUpkeep` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:keep-shortest-roads-cheapest-u-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: sabse sasta connected network rakhna, ya pehla mila shortest path tree.

**Har vertex me aati ek sabse sasti tight edge sabse sasta shortest path tree deti hai.**
