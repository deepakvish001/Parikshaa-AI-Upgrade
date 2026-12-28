## Samasya

**`n` parchiyon ke dabbe se `k` parchiyan nikalo, wapas daal kar ya bina daale, aur alag alag numbers gino.**

```text
Input     Output
2         5 4 4 1 0 1 2
5 5 1 2   5 5 4 0 1 3 2
5 5 0 2
```

Pehle case mein parchiyan wapas jaati hain aur 4 1 0 1 2 aata hai. 1 do baar aaya, isliye 5 picks hain aur 4 alag numbers. Doosre case mein parchiyan bahar rehti hain, aur 5 baar mein saari 5 parchiyan nikal jaati hain.

## Samasya samjho

- Parchiyan bahar rahen to `different` hamesha picks ki ginti ke barabar hota hai.
- Parchiyan wapas jaayen to `k`, `n` se bada ho sakta hai.
- Jo kaam ho nahi sakta usme ek bhi pick nahi milta, thode se bhi nahi.

> **Note:** Machine learning mein dono tareeke kaam aate hain. Class ko do groups mein baantte hain to wapas nahi daalte. Class ko kai baar phir se nikaal kar dekhte hain ki average kitna hilta hai, to bachchon ko wapas daalte hain.

## Hal tak pahuncho

### Example 1: teen parchiyon ka dabba

Dabbe mein 0, 1, 2 hain aur hum 4 baar nikalte hain. Wapas daal kar 2, 0, 2, 2 aa sakta hai: 4 picks aur 2 alag numbers. Bina wapas daale teen baar ke baad dabba khaali hai aur chauthi baar ho hi nahi sakti, isliye jawab hai koi pick nahi aur 0.

**Kyun ye example?** Same `n` aur `k` ek tareeke mein theek hain aur doosre mein ho hi nahi sakte.

### Brute force

Har parchi ka ek tick rakho aur picks par ek ek karke chalo. Jawab sahi hai, par ye Python loop hai.

### Optimal

Pehle poocho ki ye kaam ho sakta hai ya nahi: ye tabhi fail hota hai jab parchiyan bahar rehti hain **aur** `k`, `n` se bada hai. Phir `replace=put_back` ke saath wahi ek call karo. `np.unique` repeats hata deta hai, aur uski length alag numbers ki ginti hai.

## Code likho

Input padho, `draw_slips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + k log k) hai aur extra space O(n + k) hai.

Aam galti: `replace` likhna bhool jaana. Tab NumPy khud parchiyan wapas daal deta hai, aur ek bachcha do prize jeet sakta hai. Koi error message nahi aata.

**Nikalne se pehle hamesha poocho: ye wapas jaayega ya nahi?**
