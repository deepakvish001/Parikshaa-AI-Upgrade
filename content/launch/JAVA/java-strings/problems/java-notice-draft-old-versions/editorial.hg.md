## Samasya

**Text ko aise kaise badlein ki har purana version padha ja sake?**

```text
Input         Output
Lunch         Lunch
4             LUNCH
up - -        LUNCHToday
add Today -
show 0
show 1
```

Do edits ke baad bhi `show 0` pehla notice `Lunch` print karta hai, `show 1` `LUNCH` print karta hai, aur aakhri line sabse naya draft hai.

## Samasya samjho

- Draft numbers `0` se shuru hote hain, aur sirf edits naye drafts banate hain.
- `swap` bilkul wahi character dhoondta hai, isliye bada aur chhota letter alag hain.

> **Note:** purane drafts sambhalne ke liye tumhare function ko kuch extra nahi karna, kyunki unhe koi badal hi nahi sakta.

## Hal tak pahuncho

### Example 1: do edits aur ek nazar peechhe

`pin` se shuru karo. `swap i a` se `pan` milta hai, ek doosri String; `pin` ab bhi list mein hai. `add s -` se `pans` milta hai, teesri String. `show 0` `pin` print karta hai aur `show 1` `pan`.

**Kyun ye example?** har edit sabse naya draft padhta hai aur pehle wale sab waise hi chhodta hai.

### Brute force

Loop se ek ek character dekh kar naya draft jodo. Sahi hai, par loop mein `+` se jodna text ko baar baar copy karta hai, aur Java ke paas ye har edit pehle se hai.

### Optimal

Java ki String immutable hai: koi method uske characters nahi badal sakta. Isliye `toUpperCase`, `toLowerCase`, `replace` aur `+` sab nayi String bana kar dete hain. Wahi value return karo. Program ki list mein har edit ka alag draft rehta hai, aur purano ko bachane ke liye haath se copy nahi karni padti.

## Code likho

Input padho, `edit` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length of drafts) hai aur extra space O(total length of drafts) hai.

Aam galti: `draft.toUpperCase()` alag line mein call karke `draft` return karna, jo ab bhi purana text hai.

**String kabhi edit nahi hoti, uski jagah nayi String aati hai.**
