## Samasya

**Har murgi ki lagataar ande wale dino ki sabse lambi run aur uske sabse naye din wali run nikalo.**

```text
Input      Output
1          kali 0 0
5          rani 3 1
rani 3 1
rani 1 2
rani 2 1
rani 5 1
kali 4 0
```

`rani` ke din 1, 2, 3 lagataar hain, to longest 3. Din 4 ki row nahi, to din 5 akela hai aur current 1.

## Samasya samjho

- Register sorted nahi hai.
- Missing din run todta hai, bilkul zero ki tarah.
- Doosri murgi kabhi run aage nahi badhati.

> **Note:** upar wali row hamesha kal ki nahi hoti.

## Hal tak pahuncho

### Example 1: gap wali ek murgi

Din 2, 3, 6, 7 lo aur ande 1, 1, 1, 0. Sort ke baad din 2 block shuru karta hai, din 3 usse aage badhata hai, din 6 naya block hai kyunki step 3 hai, aur din 7 bhi naya kyunki anda nahi. Counts 1, 2, 1, 0 hain, to longest 2 aur current 0.

**Kyun ye example?** isme dono tarah ke break hain.

### Brute force

Har murgi ke din sort karke counter ke saath chalo. pandas mein har murgi par loop karke frame filter karna bahut murgiyon par slow hai.

### Optimal

Hen aur day se sort karo. Row nayi shuruaat hai agar murgi badle, din ka step 1 na ho, ya anda na ho. In flags ka `cumsum` har block ko apna number deta hai. Block ke andar ande wale flag ka `cumsum` ab tak ki length ginta hai. Har murgi ka maximum longest hai aur aakhri value current.

## Code likho

Input padho, `laying_streaks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: missing dino ko bhool jaana aur sirf zero par kaatna.

**Breaks ko flag karo, jodo, aur har island ko naam mil jaata hai.**
