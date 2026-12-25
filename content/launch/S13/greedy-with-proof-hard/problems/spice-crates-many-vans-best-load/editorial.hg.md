## Samasya

**Ek doosre me fit hone wale size ke crates ko kai vans me rakho aur sabse zyada kamaao.**

```text
Input    Output
2 3 2    29
2 6
1 4 4
2 13 1
2 10 1
9 7
```

Vans se 2 kg ki ek jagah aur 6 kg ki do jagah milti hain. Ek chhota crate chhoti jagah leta hai. Baaki teen 12 ka bundle bante hain, jo 10 wale crate se behtar hai. Sum 4 + 13 + 12 = 29 hai.

## Samasya samjho

- Har size agle size ko divide karta hai.
- Van ki limit uski apni hai, to do vans ki jagah jod nahi sakte.
- `c` ek million ho sakta hai, to barabar crates ko saath rakhna hai.

> **Note:** Har crate kam se kam 1 rupaya kamaata hai, to khaali jagah bhari jagah se kabhi behtar nahi.

## Hal tak pahuncho

### Example 1: ek bundle jo poora nahi bhara

Sizes 2 aur 8, 8 kg ki ek van. Teen chhote crates hain, har ek 6 ka, aur ek bada 17 ka hai. Ek badi jagah hai aur chhoti koi nahi. Chhote crates 18 ka bundle bante hain, jisme jagah bachi hai. Wo 17 se behtar hai, to jawab 18 hai.

**Kyun ye example?** Bundle thoda khaali reh kar bhi jeet sakta hai.

### Brute force

Har crate ke liye har van try karna exponential hai, kuch dozen crates par bhi.

### Optimal

Kisi bhi packing me van ke andar crates khiska kar use bade size se neeche bani jagahon jaisa kar sakte hain, kyunki sizes ek doosre ko divide karte hain. Sabse chhoti jagah me sirf sabse chhote crates aate hain, to exchange se use unme se best milta hai. Baaki badi jagahon me jaate hain. Bundles ke beech crates badal kar unhe best pehle bhar sakte hain. Phir bundle agle size ke crate jaisa hai. Aise hi size dar size aage jao, aur barabar value ke runs ginti ke saath rakho.

## Code likho

Input padho, `bestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:spice-crates-many-vans-best-lo-run]]

Time complexity O(z · (n + m) log n) hai aur extra space O(n + m) hai.

Aam galti: Kind badalte hi bundle band kar dena. Agle kind ko use bharna chahiye.

**Jab sizes ek doosre ko divide karein, to sabse chhota size hal karo aur baaki ko upar uthao.**
