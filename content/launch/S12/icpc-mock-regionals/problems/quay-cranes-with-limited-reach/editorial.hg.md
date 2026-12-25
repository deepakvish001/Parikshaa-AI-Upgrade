## Samasya

**Cranes ki pahunch aur speed di hai; wo sabse kam samay nikaalo jisme har container utar jaaye.**

```text
Input   Output
2 2     8
2 3
6 2
1 3 2
1 7 4
```

8 minute me reach 1 se 3 wale crane ke paas 4 lifts hain aur doosre ke paas 2. Bay 6 tak sirf doosra pahunchta hai, aur 2 lifts theek kaafi hain.

## Samasya samjho

- Bay ek position hai jiske saath containers ki ginti hai.
- Crane ke paas ek interval aur har container ka samay hai.
- `-1` ka matlab koi bay kisi pahunch me nahi.

> **Note:** Zyada samay kabhi nuksaan nahi karta, isliye jawab par search ho sakta hai.

## Hal tak pahuncho

### Example 1: ek jaisi speed wale do cranes

Bays 1 aur 4 par 3-3 containers. Crane A 1 se 4 tak aur crane B sirf 1 se 2 tak pahunchta hai, dono 2 minute per lift. `T = 6` me dono ke 3 lifts hain. Bay 1 ko B se do, kyunki B pehle khatam hota hai, aur A bay 4 ke liye bachta hai.

**Kyun ye example?** Agar bay 1 A le leta to bay 4 atak jaata.

### Brute force

Samay `T` ke liye bays ka har set check karo: uske containers un tak pahunchne wale cranes ki capacity se zyada na hon. `T` aise dhoondhna bhi `n` me exponential hai.

### Optimal

`T` fix karo. Crane `j` `T / s` lifts (neeche round) kar sakta hai. Bays ko position se aur cranes ko left end se sort karo. Har bay par shuru ho chuke cranes ko right end wale min-heap me daalo. Khatam ho chuke phenk do. Upar se lifts lete raho jab tak bay poori na ho; heap khaali hua to `T` fail. Pehle khatam hone wala crane lagana safe hai, kyunki aage ki jis bay ko wo kar sakta tha use baad me khatam hone wala bhi kar sakta hai. Phir `T` par binary search.

## Code likho

Input padho, `fastestUnload` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:quay-cranes-with-limited-reach-run]]

Time complexity O((n + m) · log m · log A), A the largest answer hai aur extra space O(n + m) hai.

Aam galti: sabse tez crane pehle chunna. Speed to lifts ki ginti me aa chuki hai, ab sirf pahunch ka ant maayne rakhta hai.

**Samay fix karte hi speeds capacity ban jaati hain.**
