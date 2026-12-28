## Samasya

**Pata karo ki ek round mein kitne draft andaze lagane chahiye, har kism ke text ke liye aur sabke liye ek saath.**

```text
Input                  Output
1                      2 1
2 3 0.2000 0.0500      1.466667 1.120000
1 1                    1 1.260000
0.8000 0.5000 0.5000
0.4000 0.5000 0.5000
```

Kism 1 ko har naye andaze se 0.8, phir 0.4, phir 0.2 tokens milte hain, jabki har andaze ka time 0.25 hai. Teesra fayda nahi deta, isliye `k = 2`, yaani 2.2 / 1.5.

## Samasya samjho

- `A[m, j]` shart wala chance hai: usse pehle ke saare andaze rakhe gaye hon.
- `k = 0` chalta hai aur theek 1 deta hai.
- Shared `k` kul time se parkha jaata hai, speed-ups ke average se nahi.

> **Note:** Andaze tak pahunchne ka chance jagah ke saath kabhi nahi badhta. Isliye kamzor pehla andaza baad ke saare andaze bigaad deta hai, chahe uske rakhe jaane par wo pakke hon.

## Hal tak pahuncho

### Example 1: chhota sa round

Chances 0.9 aur 0.5, har andaze ka kharch 0.2. Andaza 1 tak pahunchne ka chance 0.9, andaza 2 ka 0.45. Tokens: 1, 1.9, 2.35. Time: 1, 1.2, 1.4. Speed-ups: 1, 1.583, 1.679. Best `k = 2` hai.

**Kyun ye example?** Doosra andaza aadhi baar hi rakha jaata hai, phir bhi fayda deta hai kyunki wo sasta hai.

### Brute force

Har `k` ke liye pehle refusal ki har jagah dekho aur tokens ka average lo. Ye `K` mein quadratic hai: `K = 20000` aur ek kism par 200 million steps.

### Optimal

Rakhe gaye andazon ki ginti "andaza i tak pahunche aur wo rakha gaya" jaise haan-ya-na events ka jod hai, isliye uska average unke chances ka jod hai. Ye chances row ke running products hain. Running sum plus 1 se saare `k` ke tokens ek pass mein milte hain. Time se bhaag do aur best ke kaafi paas wala pehla `k` lo. Shared traffic ke liye kismon par `share · T / E` jodo aur plain time ko usse bhaag do.

## Code likho

Input padho, `best_guess_counts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(M * K) hai aur extra space O(M * K) hai.

Aam galti: Speed-ups ka average lena. Jo kism do guna dheemi hai wo har token par server ko do guna der rokti hai, isliye uska wazan zyada hai.

**Andaze tak pahunchne ke liye guna karo, tokens ginne ke liye jodo, aur mile jule traffic mein time jodo.**
