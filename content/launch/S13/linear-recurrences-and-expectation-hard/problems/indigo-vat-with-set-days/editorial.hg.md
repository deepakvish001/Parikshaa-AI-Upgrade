## Samasya

**Linear recurrence ka bahut door ka term nikaalo jab kuch terms haath se badal diye gaye hon.**

```text
Input   Output
2 1 9   59
1 1
1 1
5 10
```

Din 5 par 5 nahi, 10 set hota hai. Uske baad ke din 13, 23, 36, 59 hain.

## Samasya samjho

- `visits` kam hain, par unke beech ke din 10^18 ke aas paas ho sakte hain.
- Theek kiya hua code sirf ek din ko badalta hai. Purane din ab bhi gine jaate hain.
- `d` pehle `k` dinon me se ek ya theek karne ka din bhi ho sakta hai.

> **Note:** Do visits ke beech kuch khaas nahi hota, isliye sirf aakhri `k` codes saath le jaane hain.

## Hal tak pahuncho

### Example 1: niyam 1 1 ke saath 3 din ki chhalaang

Yahan x² = x + 1 hai. To x³ = x² + x = 2x + 1. Yaani kisi purane code ke 3 din baad ka code us code ka 1 guna plus agle ka 2 guna hai. 1, 1 se din 4 = 1 + 2 = 3, aur 1, 2 se din 5 = 1 + 4 = 5.

**Kyun ye example?** Ek hi polynomial ne do paas ke din de diye. Isliye poora state ek term jitna hi sasta hai.

### Brute force

Ek ek din chalne me 10^18 tak steps lagte hain. k by k matrix ki powers me 60 products hain, har ek 6.4 · 10^7 steps ka, ye bhi slow hai.

### Optimal

x^D squaring se nikaalo, aur har step ke baad x^k ki jagah niyam rakho. Ek step O(k²) ka hai. Coefficients lagataar k codes ke weights hain. State ko niyam se k - 1 codes aage badhao, weights un par khiskao, aur saare k naye codes le lo. Sabse naye ko `v` se badlo, aur agli visit par jao.

## Code likho

Input padho, `vatOnDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:indigo-vat-with-set-days-run]]

Time complexity O(m · k² · log d) hai aur extra space O(k²) hai.

Aam galti: sirf theek kiya hua code rakhna aur usse pehle ke k - 1 din bhool jaana.

**x^D ka remainder poore state ko aage le jaata hai, sirf ek term ko nahi.**
