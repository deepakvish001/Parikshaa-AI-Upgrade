## Samasya

**Chhote naam use karte hue har khet ko wahin ke wahin kaise badlein?**

```text
Input       Output
2 2         1 1
rice 3 10   0 0
okra 0 4    rice 0
5 -20       okra 0
```

Din 1 mein 5 judta hai: rice mein jagah hai to 8 ho jaata hai, okra 4 par rukta hai aur 1 behta hai, to wahi ek full khet hai. Din 2 mein 20 ghatta hai aur dono 0 par rukte hain.

## Samasya samjho

- Positive din par paani beh sakta hai, negative din `0` ke farsh tak pahunch sakta hai.
- Naya water agle din bhi rehta hai, isliye vector ke khet badalne zaroori hain.

> **Note:** spill mein sirf limit se upar ka paani ginta hai, kami kabhi nahi.

## Hal tak pahuncho

### Example 1: ek geele din ke baad ek garam din

Ek khet lo, water 2 aur limit 6. Rain 7 se 9 hota hai, to 3 behta hai, khet mein 6 bachta hai aur wo full hai. Phir rain -10 se -4 hota hai, jise 0 kar dete hain. Doosre din kuch nahi behta.

**Kyun ye example?** ye dono kinare, limit aur farsh, ek ke baad ek chhoota hai.

### Brute force

Index wala loop chalao aur har jagah `fields[i].water` aur `fields[i].limit` likho. Kaam wahi `n` guna `q` steps ka hai, zyada se zyada ek million, par lambe naam chhoti galtiyan chhupa dete hain.

### Optimal

`for (auto& [name, water, limit] : fields)` abhi wale `Field` ke har member ko ek naam deta hai. `&` ke saath ye naam asli object ko refer karte hain, to `water` likhne se vector badalta hai. Rain jodo, `limit` se upar ka paani spill total mein daalo, negative value ko `0` karo, aur khet full ho to gino. Dono totals pair mein return karo; `main` use `auto [full, spilled]` se phir kholta hai.

## Code likho

Input padho, `rainDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * q) hai aur extra space O(1) hai.

Aam galti: `&` ke bina `auto [name, water, limit]` likhna: phir har din subah wale paani se hi shuru hota hai.

**Binding utni hi asli hai jitni wo cheez jisse bind hui: likhna ho to `&` lagao.**
