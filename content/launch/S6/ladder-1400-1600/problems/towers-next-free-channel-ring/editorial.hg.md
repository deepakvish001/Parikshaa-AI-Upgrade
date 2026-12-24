## Samasya

**Har tower ko uski wish par ya uske baad, gole me, pehla khaali channel do.**

```text
Input     Output
5 4       4 5 1 2
4 4 4 1
```

Channel 4 pehle tower ko, 5 doosre ko milta hai. Teesre ko 4 aur 5 bhare milte hain to wo ghoom kar 1 leta hai. Chautha 1 maangta hai aur aage 2 par jaata hai.

## Samasya samjho

- Gole ka matlab: channel `n` ke baad channel 1.
- `q ≤ n` hai, to khaali channel hamesha milta hai.
- Diya hua channel kabhi wapas khaali nahi hota.

> **Note:** Channels sirf bharte hain, chhootte nahi. Isliye bhare block ke upar se koodna hamesha sahi rehta hai.

## Hal tak pahuncho

### Example 1: ghoom kar aane wala block

4 channels aur wishes 3, 4, 3 lo. Pehla tower 3 leta hai. Doosra 4 leta hai. Teesre ko 3 aur 4 bhare milte hain, wo ghoom kar 1 par aata hai aur use le leta hai.

**Kyun ye example?** Isme gole ka chakkar aur ek baar me do bhare channels ke upar koodna, dono dikhte hain.

### Brute force

Wish se aage chalte raho jab tak khaali channel na mile. Agar 100000 towers sab channel 1 maangein, to karib 5 billion steps lagte hain.

### Optimal

`look[c]` rakho, jo khaali channel ki taraf ishaara karta hai. Khaali channel khud ko point karta hai. Wish ke liye pointers follow karo jab tak koi channel khud ko point na kare, aur chalte-chalte path chhota karo. Wo channel do, phir use gole ke agle channel `c % n + 1` par point karo. Har jump ek poora bhara block paar karta hai, isliye kul kaam kam rehta hai.

## Code likho

Input padho, `giveChannels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:towers-next-free-channel-ring-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: maange hue channel `x` ka pointer badalna, jabki diya `c` tha. Tab `c` do baar de diya jaata hai.

**Jab slots sirf bharte hain, to disjoint set agla khaali slot jaldi dhoondta hai.**
