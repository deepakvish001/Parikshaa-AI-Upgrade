## Samasya

**Badlavon ke baad road ke ek part ke andar ke band hisse gino.**

```text
Input    Output
6 5      2
110110   2
2 1 6    1
2 2 4    1
1 3
2 1 6
2 3 3
```

Shuru me towers 1-2 aur 4-5 band hain. Tower 3 band hone se wo ek hissa ban jaate hain.

## Samasya samjho

- Hissa kitna bhi lamba ho, ek hi baar gina jaata hai.
- Part kisi hisse ko dono taraf se kaat sakta hai; andar wale tukde ko phir bhi trip chahiye.
- Badlav ek lamp ko palatta hai.

> **Note:** Hisse ki jagah har hisse ka pehla tower gino.

## Hal tak pahuncho

### Example 1: kata hua hissa

Lamps 0 1 1 1 0 1 aur part 3 se 6. Start marks towers 2 aur 6 par hain. (3, 6] me sirf 6 ka mark hai, aur tower 3 band hai, to jawab 2.

**Kyun ye example?** Tower 3 wala hissa part ke bahar shuru hua tha, aur lamp wala extra term use pakadta hai.

### Brute force

Har sawaal par part par chalo. n = 200000 aur 50000 sawaalon par ye arabon steps hain.

### Optimal

Tower i band ho aur tower i-1 nahi, to use 1 mark karo aur marks Fenwick tree me rakho. (l, r] me shuru hone wala har hissa apne mark se gina jaata hai. Sirf tower l wala hissa bachta hai, to l ka lamp jodo. i par badlav sirf i aur i+1 ke marks badal sakta hai.

## Code likho

Input padho, `countTrips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dark-towers-one-trip-per-stret-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: l se r ke marks jodna aur pehle shuru hua hissa bhool jaana.

**Blocks wale sawaal ko block starts ke sum me badlo.**
