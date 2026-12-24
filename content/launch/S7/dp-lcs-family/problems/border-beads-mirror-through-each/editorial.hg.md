## Samasya

**Har moti ke liye wo sabse lamba mirror pattern batao jisme wo moti rahe.**

```text
Input   Output
dbaad   4 3 4 4 4
```

Line dbaad hai. Pattern daad moti 1, 3, 4 aur 5 use karta hai. Moti 2 b hai, jiska koi jodidaar nahi, to wo sirf beech me aa sakta hai, jaise dbd me 3 moti.

## Samasya samjho

- Hatana allowed hai, khiskana nahi.
- Jawab har moti ka hai, to n numbers hain.
- Akela moti bhi size 1 ka pattern hai.

> **Note:** Normal mirror table ek baar chalane se poori line ka best milta hai, har moti ka nahi.

## Hal tak pahuncho

### Example 1: beech ka moti

`ggkgg` lo. k ka koi jodidaar nahi, to use beech me rehna hai. Uske bahar baayan hissa gg hai aur ulta daayan hissa bhi gg. Unki saanjhi list 2 letters ki hai, yaani 2 jodiyan. To k ka jawab 5 hai.

**Kyun ye example?** Isse dikhta hai ki moti ka bahar wala hissa common list ka sawaal hai.

### Brute force

Motiyon ka har subset aazmao. 1200 motiyon par ye namumkin hai.

### Optimal

Rakha hua moti ya to beech ka hai ya kisi jodi ka ek sira. `i` aur `j` wali jodi ke liye dono hisse alag alag hain: theek andar ka best mirror, aur bahar banne wali jodiyan. Andar wala normal interval table hai. Bahar, `i` se pehle ka letter `j` ke baad ke letter se judta hai, bahar ki taraf, yaani baayein hisse aur ulte daayein hisse ki sabse lambi saanjhi list. Ise saare `i`, `j` ke liye ek baar bharo. Phir har matching jodi aur har beech aazmao.

## Code likho

Input padho, `throughEach` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:border-beads-mirror-through-ea-run]]

Time complexity O(n²) hai aur extra space O(n²) hai.

Aam galti: har moti ke liye bahar wala dobara nikaalna, jo cubic hai.

**Andar wali aur bahar wali table milkar har zabardasti wali position ka jawab deti hain.**
