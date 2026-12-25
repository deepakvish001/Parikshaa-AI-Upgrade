## Samasya

**Kam se kam w vazan wale saare sets me sabse chhota vazan batao.**

```text
Input     Output
4 10      10
4 7 5 3
```

Orders 4, 7, 5, 3 aur mark 10 me 7 + 3 theek 10 banata hai, to isse chhota mumkin nahi.

## Samasya samjho

- Har order ek baar lagta hai ya bilkul nahi.
- Load `w` se upar ja sakta hai, par hume wo sabse chhota chahiye.
- `-1` tabhi aata hai jab saare vazan ka jod `w` se kam ho.

> **Note:** Orders kam hain, par sets bahut zyada. Dusri taraf totals thode hi hain.

## Hal tak pahuncho

### Example 1: ek case jahan bade orders bhatkaate hain

Orders 9, 5, 4 aur mark 8 lo. Banne wale totals 0, 4, 5, 9, 13, 14 aur 18 hain. 8 se pehla 9 hai.

**Kyun ye example?** Koi set theek mark par nahi lagta, to jawab agla maujood total hai.

### Brute force

Orders ka har set try karo. 100 orders me karib 10^30 sets hain.

### Optimal

Ek table rakho ki kaun se total ban sakte hain. Shuru me sirf 0. Har order ke liye har purana total `s` ek naya `s + weight` deta hai. Bade total se chhote ki taraf chalo, taaki ek order do baar na lage. Aakhir me `w` se upar chalo aur pehla marked total lautao.

## Code likho

Input padho, `smallestLoad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-kiln-load-reaching-ta-run]]

Time complexity O(n · S), S is the sum of all weights hai aur extra space O(S) hai.

Aam galti: order jodte waqt totals par seedha upar ki taraf chalna. Tab wahi order baar baar lad jaata hai.

**Jab values ka jod chhota ho, to sets par nahi, totals par kaam karo.**
