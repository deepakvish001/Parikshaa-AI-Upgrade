## Samasya

**Zyada se zyada ek tukde me d jodo, phir sabse lambi strictly badhti dinon ki chain nikaalo.**

```text
Input       Output
5 10        5
4 6 1 2 9
```

Din 3, 4, 5 me 10 jodne par bikri 4, 6, 11, 12, 19 hai, to paanchon din chunte hain.

## Samasya samjho

- Tukda lagataar hai; chune hue din lagataar hone zaroori nahi.
- Tukde ke andar jo din chune nahi gaye, unse farak nahi padta.
- `d` negative ho sakta hai, jo shuru ke dinon ko neeche laakar madad karta hai.

> **Note:** Sirf chune hue din kahani batate hain: kuch tukde se pehle, kuch andar, kuch baad me.

## Hal tak pahuncho

### Example 1: ooncha shuruaat ko neeche laana

Bikri 9, 10, 3 aur `d = -8`. Din 1 aur 2 ghatao: 1, 2, 3. Teeno badhte hain, aur teesra din tukde ke baad hai.

**Kyun ye example?** Isse dikhta hai ki best tukda shuru me ho sakta hai aur uski chhodi values badal jaati hain.

### Brute force

Saare tukde try karke har baar chain nikaalo. 80000 dinon par karib 3 billion tukde hain.

### Optimal

Har din ke liye teen length rakho: tukde se pehle chuna, andar, baad me. Andar din ki value a+d hai. Pehle wala pehle ke baad aata hai. Andar wala pehle ya andar ke baad. Baad wala andar ya baad ke. Har ek ko chhoti value wale pichhle dinon me best length chahiye, to har hisse ka ek prefix-maximum Fenwick tree rakho, us value par jo din ki wahan thi. Pehle teeno nikaalo, phir store karo.

## Code likho

Input padho, `longestRise` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rising-circulation-one-bonus-s-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: andar wale din ko purani value par store karna, ya padhne se pehle store karna jisse din khud ke baad aa jaaye.

**Chain me ek optional block matlab teen states: pehle, andar, baad me.**
