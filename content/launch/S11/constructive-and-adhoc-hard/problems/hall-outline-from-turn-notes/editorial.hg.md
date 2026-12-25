## Samasya

**Diye gaye mods wala ek saadha axis-parallel outline banao, ya batao ki nahi ban sakta.**

```text
Input      Output
1          4 1
LLRLRLLL   4 2
           3 2
           3 3
           2 3
           2 4
           1 4
           1 1
```

Walk me right se 4 zyada left mod hain, to hall banta hai. Ek square par do ubhaar judte hain.

## Samasya samjho

- `s_i` kone `i` ka mod hai, deewar ki disha nahi.
- Walk hall ke chaaron taraf kisi bhi taraf ho sakti hai.
- Size free hain; sirf konon ka kram matter karta hai.

> **Note:** Alag lines ki deewarein kabhi overlap nahi karti, isliye idea check karna aasan hai.

## Hal tak pahuncho

### Example 1: ek gadda hata kar wapas lagana

`LLLLLR` lo, 5 left aur 1 right. `LLR` pattern hai, to use `L` se badlo; chaar left bachte hain, ek square. Wapas jaane ke liye square ke ek kone par chhota kadam judta hai: do nayi lines, us kone ki har deewar ke paas ek.

**Kyun ye example?** Har lambi string square se isi tarah banti hai.

### Brute force

Saari deewar lambaiyan aazmao aur bina kaate band hone wali pehli walk rakho. Sirf karib 10 kone tak mumkin hai.

### Optimal

Saadhe outline ka ek chakkar poora ek circle ghoomta hai, to left aur right me theek 4 ka farak hota hai. Farak -4 ho to akshar badlo aur aakhir me drawing mirror karo. 4 se zyada kone hon to koi `LLR` zaroor hai; use `L` se badalne par farak wahi rehta hai. Ant me square hai. Badlav ulta karne par itna chhota rectangle judta hai ki aas paas kuch nahi hota. Sirf deewar lines ka kram matter karta hai, isliye har nayi line linked list me purani ke paas daalo, aur coordinates list me aakhri position hain.

## Code likho

Input padho, `hallOutline` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hall-outline-from-turn-notes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: asli coordinates rakhna aur har kadam par sabko khiskaana, jo quadratic hai.

**String ko square tak chhota karo, phir drawing wapas badhao.**
