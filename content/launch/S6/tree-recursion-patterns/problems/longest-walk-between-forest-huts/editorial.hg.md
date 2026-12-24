## Samasya

**Do huts ke beech sabse lambi walk me trails ki ginti batao.**

```text
Input                    Output
10                       5
1 2 -1 3 4 5 -1 -1 6 7
```

Hut 2 ke neeche hut 3 wali side lambi hai aur hut 4 wali side bhi. Hut 7 se hut 2 tak upar aur phir hut 6 tak neeche 5 trails lagti hain, jo top hut se guzarne wali kisi bhi walk se zyada hai.

## Samasya samjho

- Jawab me trails gini jaati hain, huts nahi.
- Walk kahin se bhi shuru aur khatam ho sakti hai.
- Wo pehle upar phir neeche jaati hai, aur top hut chhod bhi sakti hai.

> **Note:** Sabse lambi walk ka top hut ko chhoona zaroori nahi.

## Hal tak pahuncho

### Example 1: ek chhota fork

`4 8 2 1 3` lo. Huts 1 aur 3 ek-ek batati hain, to hut 8 par walk 2 trails le sakti hai, aur hut 8 upar 2 batati hai. Hut 2, 1 batati hai. Top hut par walk 2 + 1 = 3 trails leti hai. Jawab 3.

**Kyun ye example?** Isme depth upar jaati dikhti hai aur ek alag number, walk, record hota hai.

### Brute force

Har hut se shuru karke tab tak failo jab tak koi hut na bache, phir sabse badi doori rakho. Har shuruaat O(n) hai, to ye O(n^2) hai, 10^4 huts par karib 10^8 steps.

### Optimal

Har walk ko uski sabse upar wali hut se dekho. Wahan wo left me neeche ke sabse lambe raaste aur right me neeche ke sabse lambe raaste se bani hai. To har hut apne upar wali ko apni depth lautaye, aur lautane se pehle dono depths jodkar bahar rakhe best se milaye. Har hut ek baar: O(n).

## Code likho

Input padho, `longestWalk` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:longest-walk-between-forest-hu-run]]

Time complexity O(n) hai aur extra space O(h), h is the height hai.

Aam galti: parent ko left plus right lautana. Jo walk mud chuki hai wo upar nahi ja sakti.

**Jo lautate ho aur jo record karte ho, wo do alag numbers ho sakte hain.**
