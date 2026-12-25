## Samasya

**Har word ke characters emoji tode bina ulto, aur text ko do tarah se gino.**

```text
Input        Output
2            6 6 iaJ oH
Jai Ho       10 9 og 🎬 !won
go 🎬 now!
```

`Jai Ho` mein 6 units aur 6 code points hain, aur uske words `iaJ` aur `oH` ban jaate hain. `go 🎬 now!` mein clapper board 2 units leta hai, isliye 10 units par 9 code points hain.

## Samasya samjho

- `length` code units ginta hai, dikhne wale characters nahi.
- Surrogate pair do units hain jinka matlab sirf saath mein, usi order mein, hota hai.
- Sirf word ke andar ke letters hilte hain; words aur spaces wahin rehte hain.

> **Note:** string khud badli nahi ja sakti, isliye tum nayi banate ho.

## Hal tak pahuncho

### Example 1: do emoji saath

Word `a🥁` lo. Uske units hain `a`, high half, low half, to `length` 3 hai. Units ulte karne par low half, high half, `a` milta hai: dono halves galat order mein hain aur ab drum nahi bante. Spread karne par code points `a` aur `🥁` milte hain; ulta karo to `🥁a`.

**Kyun ye example?** ye theek dikhata hai ki pair katne par kya bigadta hai.

### Brute force

`charCodeAt` se indexes par loop chalao. Jab unit `0xD800` aur `0xDBFF` ke beech ho, use agle unit ke saath lo. Tukde jama karo aur ulta karo. Ye chalta hai, par ranges mein galti aasaan hai.

### Optimal

String ka iterator surrogate pairs ko pehle se jaanta hai. `[...word]` har code point ke liye ek element deta hai, to us array ko ulta karke `join("")` karo. Code points ki ginti `[...text].length` hai aur units ki `text.length`.

## Code likho

Input padho, `mirrorCaption` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L) hai aur extra space O(L) hai.

Aam galti: `split("")` use karna, ya `length` ko characters ki ginti maan lena.

**Characters ke liye string ko iterate karo; `length` aur `[i]` code units ki baat karte hain.**
