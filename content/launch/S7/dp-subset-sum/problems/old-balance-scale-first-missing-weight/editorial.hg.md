## Samasya

**Sabse chhota positive weight batao jise baaton ki koi bhi placing balance na kar sake.**

```text
Input       Output
4           5
1 3 10 30
```

Baat 1, 3, 10 aur 30 me chhote do se 1, 2, 3 aur 4 milte hain. Uske baad wali values 6 se shuru hoti hain, to pehli missing value 5 hai.

## Samasya samjho

- Saamaan hamesha left palde me hota hai.
- Left wala baat minus, right wala plus, aur dabbe wala zero gina jata hai.
- Pehla gap chahiye, sabse bada weight nahi.

> **Note:** Har baat zyada se zyada 100 hai, isliye saare jod 10^4 tak hi jate hain.

## Hal tak pahuncho

### Example 1: do baat

Baat 2 aur 5 lo. 2 ke baad antar 0 aur 2 hain. 5 ke baad 0 se 0 aur 5 milte hain, aur 2 se 2, 7 aur 3. Values 0, 2, 3, 5 aur 7 hain. Number 1 missing hai, to jawab 1 hai.

**Kyun ye example?** Isse dikhta hai ki 5 - 2 = 3 jaisa antar ek baat ko saamaan ke saath rakhne se aata hai.

### Brute force

Har baat ke liye 3 jagah try karo. 100 baaton par ye 3^100 choices hain.

### Optimal

Sirf right minus left ki value matter karti hai. Palde badalne se `d` ban jata hai `-d`, isliye sirf 0 ya badi values rakho. Reachable `d` se agla baat `x` de sakta hai `d` (dabbe me), `d + x`, ya `|d - x|`. Purani table se nayi table banao, taaki ek baat ek hi baar lage. Saare baaton ke baad 1 se upar chalo aur pehli missing value par ruko.

## Code likho

Input padho, `firstMissing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:old-balance-scale-first-missin-run]]

Time complexity O(n · S), S is the sum of the weights hai aur extra space O(S) hai.

Aam galti: sirf right palda use karna, jisse bahut se chhote weight chhoot jate hain.

**Har item ki teen choices bhi jodon ki reachability table me aa jati hain.**
