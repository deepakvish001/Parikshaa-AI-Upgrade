## Samasya

**Har slip kis pal phaadi jaaye, ye kaise chunte ho?**

```text
Input     Output
3         write ravi
2 ravi    read ravi
3 meena   tear ravi
1 ali     bell
          write meena
          read meena
          bell
          tear meena
          write ali
          tear ali
          bell
```

Pehli request mein slip `show(...)` ke andar temporary hai, isliye bell se pehle phat jaati hai. Doosri mein wo naam wala local hai, isliye bell ke baad phat-ti hai, jab function lautta hai.

## Samasya samjho

- `ring()` ek pal tay karta hai, aur slip ko usse pehle ya baad mein marna hai.
- Har request ke liye theek ek slip banti hai, isliye use aage dene mein copy nahi honi chahiye.

> **Note:** temporary `show` shuru hote hi destroy nahi hota; wo poore statement ke khatam hone tak rehta hai.

## Hal tak pahuncho

### Example 1: noor ki kind 2 request

Statement `show(Slip(name));` pehle temporary banata hai, jo `write noor` print karta hai. Phir `show` use const reference se leta hai aur `read noor` print karta hai. Semicolon par statement khatam hota hai, temporary marta hai aur `tear noor` print karta hai. Agla statement hi bell bajata hai.

**Kyun ye example?** isse dikhta hai ki temporary call ke dauraan jeeta hai, usse zyada nahi.

### Brute force

Koi slip banaye bina `cout` lines ke chaar block likh sakta hai. Output milta hai, par program objects ke baare mein kuch nahi kehta, aur har naya message phir type karna padta hai.

### Optimal

Kind 1 sirf temporary `Slip{name};` hai, jo usi line tak jeeta hai. Kind 2 temporary ko `show` ko deta hai. Kind 3 naam wali slip banata hai, dikhata hai, phir bell bajata hai; local block band hone par marta hai. Kind 4 pehle bell bajata hai phir temporary use karta hai. `show` const reference leta hai, isliye copy nahi banti.

## Code likho

Input padho, `serve` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: kind 2 mein slip ko naam dena; phir tear wali line bell ke baad aati hai.

**Naam nahi to semicolon par marega; naam hai to closing brace par.**
